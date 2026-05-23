import { apiRequest } from './apiClient.js';

export const transactionService = {
  list(filters = {}) {
    const params = new URLSearchParams();

    Object.entries(filters).forEach(([key, value]) => {
      if (value) params.set(key, value);
    });

    const query = params.toString();
    return apiRequest(`/transactions${query ? `?${query}` : ''}`);
  },

  create(data) {
    return apiRequest('/transactions', {
      method: 'POST',
      body: data,
    });
  },

  update(id, data) {
    return apiRequest(`/transactions/${encodeURIComponent(id)}`, {
      method: 'PUT',
      body: data,
    });
  },

  delete(id) {
    return apiRequest(`/transactions/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
  },
};
