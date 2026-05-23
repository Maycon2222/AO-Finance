import { userRepository } from '../repositories/userRepository.js';
import { comparePassword, hashPassword } from '../utils/password.js';
import { signAuthToken } from '../utils/jwt.js';
import { sanitizeUser } from '../utils/sanitizeUser.js';

export const authService = {
  async register({ name, email, password }) {
    const normalizedEmail = email.toLowerCase();
    const existingUser = await userRepository.findByEmail(normalizedEmail);

    if (existingUser) {
      const error = new Error('Este e-mail ja esta cadastrado.');
      error.statusCode = 409;
      throw error;
    }

    const passwordHash = await hashPassword(password);
    const user = await userRepository.create({
      name,
      email: normalizedEmail,
      passwordHash,
    });

    return {
      user: sanitizeUser(user),
      token: signAuthToken(user),
    };
  },

  async login({ email, password }) {
    const user = await userRepository.findByEmail(email.toLowerCase());

    if (!user) {
      const error = new Error('Credenciais invalidas.');
      error.statusCode = 401;
      throw error;
    }

    const passwordMatches = await comparePassword(password, user.passwordHash);

    if (!passwordMatches) {
      const error = new Error('Credenciais invalidas.');
      error.statusCode = 401;
      throw error;
    }

    return {
      user: sanitizeUser(user),
      token: signAuthToken(user),
    };
  },

  getCurrentUser(user) {
    return sanitizeUser(user);
  },
};
