import { transactionRepository } from '../repositories/transactionRepository.js';

export const transactionService = {
  async list(userId, filters) {
    const transactions = await transactionRepository.listByUser(userId, filters);
    return buildTransactionPayload(transactions);
  },

  async create(userId, data) {
    const transaction = await transactionRepository.create(userId, data);
    return mapTransaction(transaction);
  },

  async update(userId, id, data) {
    const transaction = await transactionRepository.updateByUser(id, userId, data);

    if (!transaction) {
      const error = new Error('Transacao nao encontrada.');
      error.statusCode = 404;
      throw error;
    }

    return mapTransaction(transaction);
  },

  async delete(userId, id) {
    const transaction = await transactionRepository.deleteByUser(id, userId);

    if (!transaction) {
      const error = new Error('Transacao nao encontrada.');
      error.statusCode = 404;
      throw error;
    }

    return { id };
  },
};

function buildTransactionPayload(transactions) {
  const totals = transactions.reduce(
    (acc, transaction) => {
      const amount = Number(transaction.amount);
      if (transaction.type === 'INCOME') acc.income += amount;
      if (transaction.type === 'EXPENSE') acc.expense += amount;
      if (transaction.type === 'INVESTMENT') acc.investment += amount;
      acc.count += 1;
      return acc;
    },
    { income: 0, expense: 0, investment: 0, count: 0 },
  );

  const categories = [...new Set(transactions.map((item) => item.categoryName).filter(Boolean))];

  return {
    summary: {
      income: totals.income,
      expense: totals.expense,
      investment: totals.investment,
      balance: totals.income - totals.expense - totals.investment,
      count: totals.count,
    },
    categories,
    transactions: transactions.map(mapTransaction),
  };
}

function mapTransaction(transaction) {
  return {
    id: transaction.id,
    type: transaction.type,
    description: transaction.description,
    amount: Number(transaction.amount),
    category: transaction.category?.name || transaction.categoryName || 'Sem categoria',
    date: transaction.date,
    note: transaction.note || '',
    createdAt: transaction.createdAt,
    updatedAt: transaction.updatedAt,
  };
}
