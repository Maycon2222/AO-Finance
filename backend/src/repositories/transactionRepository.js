import { randomUUID } from 'node:crypto';
import { Prisma } from '@prisma/client';
import { prisma } from '../database/prismaClient.js';

export const transactionRepository = {
  async listByUser(userId, filters = {}) {
    const where = buildTransactionWhere(userId, filters);

    return prisma.$queryRaw`
      SELECT
        t.id,
        t.description,
        t.amount,
        t.type,
        t.date,
        t.note,
        t."createdAt",
        t."updatedAt",
        c.name AS categoryName
      FROM transactions t
      LEFT JOIN categories c ON c.id = t."categoryId"
      WHERE ${where}
      ORDER BY t.date DESC, t."createdAt" DESC
    `;
  },

  listRecentByUser(userId) {
    return prisma.transaction.findMany({
      where: { userId },
      orderBy: { date: 'desc' },
      take: 8,
      include: {
        category: true,
      },
    });
  },

  getSummaryByUser(userId) {
    return prisma.transaction.groupBy({
      by: ['type'],
      where: { userId },
      _sum: {
        amount: true,
      },
    });
  },

  async findByIdForUser(id, userId) {
    const rows = await prisma.$queryRaw`
      SELECT
        t.id,
        t.description,
        t.amount,
        t.type,
        t.date,
        t.note,
        t."createdAt",
        t."updatedAt",
        c.name AS categoryName
      FROM transactions t
      LEFT JOIN categories c ON c.id = t."categoryId"
      WHERE t.id = ${id} AND t."userId" = ${userId}
      LIMIT 1
    `;

    return rows[0] || null;
  },

  async create(userId, data) {
    const category = await upsertCategory(userId, data.category, data.type);
    const id = randomUUID();
    const now = new Date();

    await prisma.$executeRaw`
      INSERT INTO transactions (
        id, description, amount, type, date, note, "userId", "categoryId", "createdAt", "updatedAt"
      )
      VALUES (
        ${id}, ${data.description}, ${data.amount}, ${data.type}, ${data.date},
        ${data.note || null}, ${userId}, ${category.id}, ${now}, ${now}
      )
    `;

    return this.findByIdForUser(id, userId);
  },

  async updateByUser(id, userId, data) {
    const existingTransaction = await this.findByIdForUser(id, userId);

    if (!existingTransaction) {
      return null;
    }

    const category = await upsertCategory(userId, data.category, data.type);
    const now = new Date();

    await prisma.$executeRaw`
      UPDATE transactions
      SET
        description = ${data.description},
        amount = ${data.amount},
        type = ${data.type},
        date = ${data.date},
        note = ${data.note || null},
        "categoryId" = ${category.id},
        "updatedAt" = ${now}
      WHERE id = ${id} AND "userId" = ${userId}
    `;

    return this.findByIdForUser(id, userId);
  },

  async deleteByUser(id, userId) {
    const existingTransaction = await this.findByIdForUser(id, userId);

    if (!existingTransaction) {
      return null;
    }

    await prisma.$executeRaw`
      DELETE FROM transactions
      WHERE id = ${id} AND "userId" = ${userId}
    `;

    return existingTransaction;
  },
};

function buildTransactionWhere(userId, filters) {
  const conditions = [Prisma.sql`t."userId" = ${userId}`];

  if (filters.type) {
    conditions.push(Prisma.sql`t.type = ${filters.type}`);
  }

  if (filters.category) {
    conditions.push(Prisma.sql`c.name = ${filters.category}`);
  }

  if (filters.month) {
    const [year, month] = filters.month.split('-').map(Number);
    const startDate = new Date(Date.UTC(year, month - 1, 1));
    const endDate = new Date(Date.UTC(year, month, 1));
    conditions.push(Prisma.sql`t.date >= ${startDate}`);
    conditions.push(Prisma.sql`t.date < ${endDate}`);
  }

  return Prisma.join(conditions, ' AND ');
}

function upsertCategory(userId, name, type) {
  return prisma.category.upsert({
    where: {
      userId_name_type: {
        userId,
        name,
        type,
      },
    },
    create: {
      userId,
      name,
      type,
    },
    update: {},
  });
}
