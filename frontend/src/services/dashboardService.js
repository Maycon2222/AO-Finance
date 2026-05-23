import { apiRequest } from './apiClient.js';

export const dashboardService = {
  getDashboard() {
    return apiRequest('/dashboard');
  },
};
