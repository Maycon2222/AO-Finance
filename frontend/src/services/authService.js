import { apiRequest } from './apiClient.js';

export const authService = {
  register(data) {
    return apiRequest('/auth/register', {
      method: 'POST',
      body: data,
    });
  },

  login(data) {
    return apiRequest('/auth/login', {
      method: 'POST',
      body: data,
    });
  },

  getCurrentUser() {
    return apiRequest('/auth/me');
  },

  logout() {
    return apiRequest('/auth/logout', {
      method: 'POST',
    });
  },
};
