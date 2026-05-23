import { app } from '../app.js';
import { prisma } from '../database/prismaClient.js';

function request(baseUrl, path, options = {}) {
  return fetch(`${baseUrl}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
  });
}

async function runSmokeTest() {
  const server = app.listen(0);
  const port = server.address().port;
  const baseUrl = `http://127.0.0.1:${port}/api`;
  const email = `teste-${Date.now()}@finora.local`;

  try {
    const register = await request(baseUrl, '/auth/register', {
      method: 'POST',
      body: JSON.stringify({
        name: 'Usuario Teste',
        email,
        password: 'Senha123',
      }),
    });

    if (register.status !== 201) {
      throw new Error(`Register failed with status ${register.status}`);
    }

    const cookie = register.headers.get('set-cookie');

    const me = await request(baseUrl, '/auth/me', {
      headers: { Cookie: cookie },
    });

    if (me.status !== 200) {
      throw new Error(`Current user failed with status ${me.status}`);
    }

    const dashboard = await request(baseUrl, '/dashboard', {
      headers: { Cookie: cookie },
    });

    if (dashboard.status !== 200) {
      throw new Error(`Dashboard failed with status ${dashboard.status}`);
    }

    const createTransaction = await request(baseUrl, '/transactions', {
      method: 'POST',
      headers: { Cookie: cookie },
      body: JSON.stringify({
        type: 'INCOME',
        description: 'Recebimento teste',
        amount: 1500,
        category: 'Receitas',
        date: new Date().toISOString().slice(0, 10),
        note: 'Registro criado pelo smoke test.',
      }),
    });

    if (createTransaction.status !== 201) {
      throw new Error(`Create transaction failed with status ${createTransaction.status}`);
    }

    const createdPayload = await createTransaction.json();
    const transactionId = createdPayload.data.transaction.id;

    const listTransactions = await request(baseUrl, '/transactions?type=INCOME', {
      headers: { Cookie: cookie },
    });

    if (listTransactions.status !== 200) {
      throw new Error(`List transactions failed with status ${listTransactions.status}`);
    }

    const updateTransaction = await request(baseUrl, `/transactions/${transactionId}`, {
      method: 'PUT',
      headers: { Cookie: cookie },
      body: JSON.stringify({
        type: 'INVESTMENT',
        description: 'Aplicacao teste',
        amount: 250,
        category: 'Tesouro Direto',
        date: new Date().toISOString().slice(0, 10),
        note: 'Registro editado pelo smoke test.',
      }),
    });

    if (updateTransaction.status !== 200) {
      throw new Error(`Update transaction failed with status ${updateTransaction.status}`);
    }

    const deleteTransaction = await request(baseUrl, `/transactions/${transactionId}`, {
      method: 'DELETE',
      headers: { Cookie: cookie },
    });

    if (deleteTransaction.status !== 200) {
      throw new Error(`Delete transaction failed with status ${deleteTransaction.status}`);
    }

    const logout = await request(baseUrl, '/auth/logout', {
      method: 'POST',
      headers: { Cookie: cookie },
    });

    if (logout.status !== 200) {
      throw new Error(`Logout failed with status ${logout.status}`);
    }

    console.log('Smoke test passed.');
  } finally {
    await prisma.$disconnect();
    server.close();
  }
}

runSmokeTest().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
