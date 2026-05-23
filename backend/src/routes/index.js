import { Router } from 'express';
import { authRoutes } from './authRoutes.js';
import { dashboardRoutes } from './dashboardRoutes.js';
import { transactionRoutes } from './transactionRoutes.js';

export const apiRoutes = Router();

apiRoutes.get('/health', (req, res) => {
  res.json({ success: true, data: { status: 'ok' } });
});

apiRoutes.use('/auth', authRoutes);
apiRoutes.use('/dashboard', dashboardRoutes);
apiRoutes.use('/transactions', transactionRoutes);
