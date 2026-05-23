import { dashboardService } from '../services/dashboardService.js';
import { successResponse } from '../utils/apiResponse.js';

export const dashboardController = {
  async index(req, res, next) {
    try {
      const dashboard = await dashboardService.getInitialDashboard(req.user.id);
      return successResponse(res, dashboard);
    } catch (error) {
      return next(error);
    }
  },
};
