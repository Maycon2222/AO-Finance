export function validateTransactionForm(data) {
  if (!['INCOME', 'EXPENSE', 'INVESTMENT'].includes(data.type)) {
    return { valid: false, message: 'Selecione receita, despesa ou investimento.' };
  }

  if (String(data.description || '').trim().length < 2) {
    return { valid: false, message: 'Informe uma descricao.' };
  }

  if (!Number.isFinite(Number(data.amount)) || Number(data.amount) <= 0) {
    return { valid: false, message: 'Informe um valor maior que zero.' };
  }

  if (String(data.category || '').trim().length < 2) {
    return { valid: false, message: 'Informe uma categoria.' };
  }

  if (!data.date) {
    return { valid: false, message: 'Informe a data da transacao.' };
  }

  return { valid: true };
}
