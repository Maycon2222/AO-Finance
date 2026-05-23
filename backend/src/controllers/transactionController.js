import { transactionService } from '../services/transactionService.js';
import { successResponse } from '../utils/apiResponse.js';

export const transactionController = {
  async index(req, res, next) {
    try {
      const payload = await transactionService.list(req.user.id, req.query);
      return successResponse(res, payload);
    } catch (error) {
      return next(error);
    }
  },

  async create(req, res, next) {
    try {
      const transaction = await transactionService.create(req.user.id, req.body);
      return successResponse(res, { transaction }, 201);
    } catch (error) {
      return next(error);
    }
  },

  async update(req, res, next) {
    try {
      const transaction = await transactionService.update(req.user.id, req.params.id, req.body);
      return successResponse(res, { transaction });
    } catch (error) {
      return next(error);
    }
  },

  async delete(req, res, next) {
    try {
      const result = await transactionService.delete(req.user.id, req.params.id);
      return successResponse(res, result);
    } catch (error) {
      return next(error);
    }
  },
};
