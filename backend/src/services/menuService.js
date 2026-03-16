import prisma from '../config/database.js';

// Menu Categories
export const createMenuCategory = async (restaurantId, name, description) => {
  const category = await prisma.menuCategory.create({
    data: {
      restaurantId,
      name,
      description,
    },
  });
  
  return category;
};

export const getMenuCategories = async (restaurantId) => {
  const categories = await prisma.menuCategory.findMany({
    where: { restaurantId },
    orderBy: { order: 'asc' },
  });
  
  return categories;
};

export const updateMenuCategory = async (restaurantId, categoryId, name, description) => {
  const category = await prisma.menuCategory.update({
    where: { id: categoryId },
    data: { name, description },
  });
  
  return category;
};

export const deleteMenuCategory = async (restaurantId, categoryId) => {
  // Delete all menu items in this category first
  await prisma.menuItem.deleteMany({
    where: { categoryId },
  });
  
  await prisma.menuCategory.delete({
    where: { id: categoryId },
  });
  
  return { message: 'Category deleted' };
};

// Menu Items
export const createMenuItem = async (restaurantId, categoryId, name, description, price, image) => {
  const menuItem = await prisma.menuItem.create({
    data: {
      restaurantId,
      categoryId,
      name,
      description,
      price: parseFloat(price),
      image,
      available: true,
    },
  });
  
  return menuItem;
};

export const getMenuItems = async (restaurantId, categoryId = null) => {
  const where = { restaurantId };
  if (categoryId) {
    where.categoryId = categoryId;
  }
  
  const menuItems = await prisma.menuItem.findMany({
    where,
    include: {
      category: true,
    },
  });
  
  return menuItems;
};

export const getMenuItemsByCategory = async (restaurantId) => {
  const categories = await prisma.menuCategory.findMany({
    where: { restaurantId },
    orderBy: { order: 'asc' },
    include: {
      menuItems: {
        where: { available: true },
      },
    },
  });
  
  return categories;
};

export const updateMenuItem = async (restaurantId, menuItemId, updates) => {
  if (updates.price) {
    updates.price = parseFloat(updates.price);
  }
  
  const menuItem = await prisma.menuItem.update({
    where: { id: menuItemId },
    data: updates,
    include: {
      category: true,
    },
  });
  
  return menuItem;
};

export const deleteMenuItem = async (restaurantId, menuItemId) => {
  await prisma.menuItem.delete({
    where: { id: menuItemId },
  });
  
  return { message: 'Menu item deleted' };
};

export const toggleMenuItemAvailability = async (restaurantId, menuItemId) => {
  const menuItem = await prisma.menuItem.findUnique({
    where: { id: menuItemId },
  });
  
  if (!menuItem) {
    throw { status: 404, message: 'Menu item not found' };
  }
  
  const updated = await prisma.menuItem.update({
    where: { id: menuItemId },
    data: { available: !menuItem.available },
  });
  
  return updated;
};
