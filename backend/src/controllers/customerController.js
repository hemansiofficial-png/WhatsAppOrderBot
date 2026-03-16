import * as customerService from '../services/customerService.js';

export const getCustomers = async (req, res, next) => {
  try {
    const restaurantId = req.restaurantId;
    const limit = parseInt(req.query.limit) || 100;
    const offset = parseInt(req.query.offset) || 0;
    
    const customers = await customerService.getCustomers(restaurantId, limit, offset);
    res.json(customers);
  } catch (error) {
    next(error);
  }
};

export const getCustomerById = async (req, res, next) => {
  try {
    const restaurantId = req.restaurantId;
    const customerId = req.params.id;
    
    const customer = await customerService.getCustomerById(restaurantId, customerId);
    res.json(customer);
  } catch (error) {
    next(error);
  }
};

export const getTopCustomers = async (req, res, next) => {
  try {
    const restaurantId = req.restaurantId;
    const limit = parseInt(req.query.limit) || 10;
    
    const customers = await customerService.getTopCustomers(restaurantId, limit);
    res.json(customers);
  } catch (error) {
    next(error);
  }
};

export const updateCustomer = async (req, res, next) => {
  try {
    const restaurantId = req.restaurantId;
    const customerId = req.params.id;
    const { name } = req.body;
    
    const customer = await customerService.updateCustomer(restaurantId, customerId, name);
    res.json(customer);
  } catch (error) {
    next(error);
  }
};
