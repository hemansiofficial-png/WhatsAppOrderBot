import * as orderService from '../services/orderService.js';

export const createOrder = async (req, res, next) => {
  try {
    const restaurantId = req.restaurantId;
    const { customerPhone, customerName, items, notes } = req.body;
    
    const order = await orderService.createOrder(
      restaurantId,
      customerPhone,
      customerName,
      items,
      notes
    );
    res.status(201).json(order);
  } catch (error) {
    next(error);
  }
};

export const getOrders = async (req, res, next) => {
  try {
    const restaurantId = req.restaurantId;
    const status = req.query.status;
    const limit = parseInt(req.query.limit) || 50;
    const offset = parseInt(req.query.offset) || 0;
    
    const orders = await orderService.getOrders(restaurantId, status, limit, offset);
    res.json(orders);
  } catch (error) {
    next(error);
  }
};

export const getOrderById = async (req, res, next) => {
  try {
    const restaurantId = req.restaurantId;
    const orderId = req.params.id;
    
    const order = await orderService.getOrderById(restaurantId, orderId);
    res.json(order);
  } catch (error) {
    next(error);
  }
};

export const updateOrderStatus = async (req, res, next) => {
  try {
    const restaurantId = req.restaurantId;
    const orderId = req.params.id;
    const { status } = req.body;
    
    const order = await orderService.updateOrderStatus(restaurantId, orderId, status);
    res.json(order);
  } catch (error) {
    next(error);
  }
};

export const getOrderStats = async (req, res, next) => {
  try {
    const restaurantId = req.restaurantId;
    const days = parseInt(req.query.days) || 7;
    
    const stats = await orderService.getOrderStats(restaurantId, days);
    res.json(stats);
  } catch (error) {
    next(error);
  }
};
