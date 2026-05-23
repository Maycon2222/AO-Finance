import { z } from 'zod';

const transactionTypeSchema = z.enum(['INCOME', 'EXPENSE', 'INVESTMENT'], {
  errorMap: () => ({ message: 'Tipo de transacao invalido.' }),
});

export const transactionIdSchema = z.object({
  id: z.string().trim().min(8, 'Identificador invalido.').max(80, 'Identificador invalido.'),
});

export const transactionQuerySchema = z.object({
  type: z
    .string()
    .optional()
    .transform((value) => (value ? value.toUpperCase() : undefined))
    .pipe(transactionTypeSchema.optional()),
  category: z.string().trim().max(80, 'Categoria muito longa.').optional(),
  month: z
    .string()
    .regex(/^\d{4}-\d{2}$/, 'Mes invalido. Use AAAA-MM.')
    .optional(),
});

export const createTransactionSchema = z.object({
  type: z
    .string()
    .transform((value) => value.toUpperCase())
    .pipe(transactionTypeSchema),
  description: z
    .string()
    .trim()
    .min(2, 'Informe uma descricao.')
    .max(120, 'Descricao muito longa.'),
  amount: z.coerce
    .number({ invalid_type_error: 'Informe um valor valido.' })
    .positive('O valor deve ser maior que zero.')
    .max(999999999, 'Valor muito alto.'),
  category: z
    .string()
    .trim()
    .min(2, 'Informe uma categoria.')
    .max(80, 'Categoria muito longa.'),
  date: z.coerce.date({ invalid_type_error: 'Informe uma data valida.' }),
  note: z.string().trim().max(240, 'Observacao muito longa.').optional().default(''),
});

export const updateTransactionSchema = createTransactionSchema;
