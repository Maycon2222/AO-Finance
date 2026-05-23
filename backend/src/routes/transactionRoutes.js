import { Router } from 'express';
import { transactionController } from '../controllers/transactionController.js';
import { requireAuth } from '../middlewares/authMiddleware.js';
import { validateBody, validateParams, validateQuery } from '../middlewares/validateRequest.js';
import {
  createTransactionSchema,
  transactionIdSchema,
  transactionQuerySchema,
  updateTransactionSchema,
} from '../validators/transactionValidators.js';

export const transactionRoutes = Router();

transactionRoutes.use(requireAuth);

transactionRoutes.get('/', validateQuery(transactionQuerySchema), transactionController.index);
transactionRoutes.post('/', validateBody(createTransactionSchema), transactionController.create);
transactionRoutes.put(
  '/:id',
  validateParams(transactionIdSchema),
  validateBody(updateTransactionSchema),
  transactionController.update,
);
transactionRoutes.delete(
  '/:id',
  validateParams(transactionIdSchema),
  transactionController.delete,
);
