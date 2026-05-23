import { env } from '../config/env.js';
import { errorResponse } from '../utils/apiResponse.js';

export function notFoundHandler(req, res) {
  return errorResponse(res, 'Recurso nao encontrado.', 404);
}

export function errorHandler(error, req, res, next) {
  const statusCode = error.statusCode || 500;

  if (!env.isProduction) {
    console.error(error.message);
  }

  const message =
    statusCode >= 500 ? 'Erro interno. Tente novamente mais tarde.' : error.message;

  return errorResponse(res, message, statusCode);
}
