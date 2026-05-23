import { prisma } from '../database/prismaClient.js';

export const userRepository = {
  findByEmail(email) {
    return prisma.user.findUnique({
      where: { email },
    });
  },

  findById(id) {
    return prisma.user.findUnique({
      where: { id },
    });
  },

  create({ name, email, passwordHash }) {
    return prisma.user.create({
      data: {
        name,
        email,
        passwordHash,
        categories: {
          create: [
            { name: 'Receitas', type: 'INCOME' },
            { name: 'Despesas fixas', type: 'EXPENSE' },
            { name: 'Operacional', type: 'EXPENSE' },
            { name: 'Investimentos', type: 'INVESTMENT' },
          ],
        },
      },
    });
  },
};
