import * as analyticsService from '../services/analyticsService.js';

export const getDailyAnalytics = async (req, res, next) => {
  try {
    const restaurantId = req.restaurantId;
    const days = parseInt(req.query.days) || 30;
    
    const analytics = await analyticsService.getDailyAnalytics(restaurantId, days);
    res.json(analytics);
  } catch (error) {
    next(error);
  }
};

export const getTopSellingItems = async (req, res, next) => {
  try {
    const restaurantId = req.restaurantId;
    const limit = parseInt(req.query.limit) || 10;
    
    const items = await analyticsService.getTopSellingItems(restaurantId, limit);
    res.json(items);
  } catch (error) {
    next(error);
  }
};

export const getRevenueStats = async (req, res, next) => {
  try {
    const restaurantId = req.restaurantId;
    const days = parseInt(req.query.days) || 30;
    
    const stats = await analyticsService.getRevenueStats(restaurantId, days);
    res.json(stats);
  } catch (error) {
    next(error);
  }
};

export const getDashboardStats = async (req, res, next) => {
  try {
    const restaurantId = req.restaurantId;
    
    const stats = await analyticsService.getDashboardStats(restaurantId);
    res.json(stats);
  } catch (error) {
    next(error);
  }
};
