import { authService } from '../services/authService.js';
import { successResponse } from '../utils/apiResponse.js';
import { env } from '../config/env.js';

const cookieOptions = {
  httpOnly: true,
  sameSite: 'lax',
  secure: env.isProduction,
  path: '/',
  maxAge: 60 * 60 * 1000,
};

function setAuthCookie(res, token) {
  res.cookie('access_token', token, cookieOptions);
}

export const authController = {
  async register(req, res, next) {
    try {
      const result = await authService.register(req.body);
      setAuthCookie(res, result.token);
      return successResponse(res, { user: result.user }, 201);
    } catch (error) {
      return next(error);
    }
  },

  async login(req, res, next) {
    try {
      const result = await authService.login(req.body);
      setAuthCookie(res, result.token);
      return successResponse(res, { user: result.user });
    } catch (error) {
      return next(error);
    }
  },

  async me(req, res) {
    return successResponse(res, { user: authService.getCurrentUser(req.user) });
  },

  async logout(req, res) {
    res.clearCookie('access_token', { ...cookieOptions, maxAge: 0 });
    return successResponse(res, { message: 'Logout realizado com sucesso.' });
  },
};
