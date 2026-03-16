import * as menuService from '../services/menuService.js';

// Menu Categories
export const createCategory = async (req, res, next) => {
  try {
    const restaurantId = req.restaurantId;
    const { name, description } = req.body;
    
    const category = await menuService.createMenuCategory(restaurantId, name, description);
    res.status(201).json(category);
  } catch (error) {
    next(error);
  }
};

export const getCategories = async (req, res, next) => {
  try {
    const restaurantId = req.restaurantId;
    
    const categories = await menuService.getMenuCategories(restaurantId);
    res.json(categories);
  } catch (error) {
    next(error);
  }
};

export const updateCategory = async (req, res, next) => {
  try {
    const restaurantId = req.restaurantId;
    const categoryId = req.params.id;
    const { name, description } = req.body;
    
    const category = await menuService.updateMenuCategory(restaurantId, categoryId, name, description);
    res.json(category);
  } catch (error) {
    next(error);
  }
};

export const deleteCategory = async (req, res, next) => {
  try {
    const restaurantId = req.restaurantId;
    const categoryId = req.params.id;
    
    const result = await menuService.deleteMenuCategory(restaurantId, categoryId);
    res.json(result);
  } catch (error) {
    next(error);
  }
};

// Menu Items
export const createMenuItem = async (req, res, next) => {
  try {
    const restaurantId = req.restaurantId;
    const { categoryId, name, description, price, image } = req.body;
    
    const menuItem = await menuService.createMenuItem(
      restaurantId,
      categoryId,
      name,
      description,
      price,
      image
    );
    res.status(201).json(menuItem);
  } catch (error) {
    next(error);
  }
};

export const getMenuItems = async (req, res, next) => {
  try {
    const restaurantId = req.restaurantId;
    const categoryId = req.query.categoryId;
    
    const menuItems = await menuService.getMenuItems(restaurantId, categoryId);
    res.json(menuItems);
  } catch (error) {
    next(error);
  }
};

export const getFullMenu = async (req, res, next) => {
  try {
    const restaurantId = req.restaurantId;
    
    const menu = await menuService.getMenuItemsByCategory(restaurantId);
    res.json(menu);
  } catch (error) {
    next(error);
  }
};

export const updateMenuItem = async (req, res, next) => {
  try {
    const restaurantId = req.restaurantId;
    const menuItemId = req.params.id;
    
    const menuItem = await menuService.updateMenuItem(restaurantId, menuItemId, req.body);
    res.json(menuItem);
  } catch (error) {
    next(error);
  }
};

export const deleteMenuItem = async (req, res, next) => {
  try {
    const restaurantId = req.restaurantId;
    const menuItemId = req.params.id;
    
    const result = await menuService.deleteMenuItem(restaurantId, menuItemId);
    res.json(result);
  } catch (error) {
    next(error);
  }
};

export const toggleAvailability = async (req, res, next) => {
  try {
    const restaurantId = req.restaurantId;
    const menuItemId = req.params.id;
    
    const menuItem = await menuService.toggleMenuItemAvailability(restaurantId, menuItemId);
    res.json(menuItem);
  } catch (error) {
    next(error);
  }
};
