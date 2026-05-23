import { transactionRepository } from '../repositories/transactionRepository.js';

export const dashboardService = {
  async getInitialDashboard(userId) {
    const [summary, recentTransactions] = await Promise.all([
      transactionRepository.getSummaryByUser(userId),
      transactionRepository.listRecentByUser(userId),
    ]);

    const totals = summary.reduce(
      (acc, item) => {
        const value = Number(item._sum.amount || 0);
        if (item.type === 'INCOME') acc.income += value;
        if (item.type === 'EXPENSE') acc.expense += value;
        if (item.type === 'INVESTMENT') acc.investment += value;
        return acc;
      },
      { income: 0, expense: 0, investment: 0 },
    );

    return {
      totals: {
        income: totals.income,
        expense: totals.expense,
        investment: totals.investment,
        balance: totals.income - totals.expense - totals.investment,
      },
      recentTransactions: recentTransactions.map((transaction) => ({
        id: transaction.id,
        description: transaction.description,
        amount: Number(transaction.amount),
        type: transaction.type,
        date: transaction.date,
        category: transaction.category?.name || 'Sem categoria',
      })),
    };
  },
};
