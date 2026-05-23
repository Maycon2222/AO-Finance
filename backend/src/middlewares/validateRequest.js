import { errorResponse } from '../utils/apiResponse.js';

export function validateBody(schema) {
  return (req, res, next) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      const message = result.error.errors[0]?.message || 'Dados invalidos.';
      return errorResponse(res, message, 400);
    }

    req.body = result.data;
    return next();
  };
}

export function validateParams(schema) {
  return (req, res, next) => {
    const result = schema.safeParse(req.params);

    if (!result.success) {
      const message = result.error.errors[0]?.message || 'Parametros invalidos.';
      return errorResponse(res, message, 400);
    }

    req.params = result.data;
    return next();
  };
}

export function validateQuery(schema) {
  return (req, res, next) => {
    const result = schema.safeParse(req.query);

    if (!result.success) {
      const message = result.error.errors[0]?.message || 'Filtros invalidos.';
      return errorResponse(res, message, 400);
    }

    req.query = result.data;
    return next();
  };
}
