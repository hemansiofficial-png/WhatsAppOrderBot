import * as authService from '../services/authService.js';

export const register = async (req, res, next) => {
  try {
    const { name, email, password, phone, address } = req.body;
    
    const result = await authService.registerRestaurant(name, email, password, phone, address);
    res.status(201).json(result);
  } catch (error) {
    next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    
    const result = await authService.loginRestaurant(email, password);
    res.json(result);
  } catch (error) {
    next(error);
  }
};

export const getProfile = async (req, res, next) => {
  try {
    const restaurantId = req.restaurantId;
    
    const profile = await authService.getRestaurantProfile(restaurantId);
    res.json(profile);
  } catch (error) {
    next(error);
  }
};

export const updateProfile = async (req, res, next) => {
  try {
    const restaurantId = req.restaurantId;
    const { name, phone, address, logo } = req.body;
    
    const updates = {};
    if (name) updates.name = name;
    if (phone) updates.phone = phone;
    if (address) updates.address = address;
    if (logo) updates.logo = logo;
    
    const profile = await authService.updateRestaurantProfile(restaurantId, updates);
    res.json(profile);
  } catch (error) {
    next(error);
  }
};

export const changePassword = async (req, res, next) => {
  try {
    const restaurantId = req.restaurantId;
    const { currentPassword, newPassword } = req.body;
    
    const result = await authService.updatePassword(restaurantId, currentPassword, newPassword);
    res.json(result);
  } catch (error) {
    next(error);
  }
};
