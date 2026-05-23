import { verifyAuthToken } from '../utils/jwt.js';
import { errorResponse } from '../utils/apiResponse.js';
import { userRepository } from '../repositories/userRepository.js';

export async function requireAuth(req, res, next) {
  try {
    const token = req.cookies?.access_token;

    if (!token) {
      return errorResponse(res, 'Autenticacao obrigatoria.', 401);
    }

    const payload = verifyAuthToken(token);
    const user = await userRepository.findById(payload.sub);

    if (!user) {
      return errorResponse(res, 'Sessao invalida.', 401);
    }

    req.user = user;
    return next();
  } catch {
    return errorResponse(res, 'Sessao expirada ou invalida.', 401);
  }
}
