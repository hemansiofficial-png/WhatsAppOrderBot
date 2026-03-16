import prisma from '../config/database.js';

export const createOrder = async (restaurantId, customerPhone, customerName, items, notes = '') => {
  // Calculate total price
  let totalPrice = 0;
  
  // Verify menu items and calculate price
  const orderItems = [];
  for (const item of items) {
    const menuItem = await prisma.menuItem.findUnique({
      where: { id: item.menuItemId },
    });
    
    if (!menuItem) {
      throw { status: 404, message: `Menu item ${item.menuItemId} not found` };
    }
    
    const itemTotal = menuItem.price * item.quantity;
    totalPrice += itemTotal;
    
    orderItems.push({
      menuItemId: item.menuItemId,
      quantity: item.quantity,
      price: menuItem.price,
    });
  }
  
  // Get or create customer
  let customer = await prisma.customer.findUnique({
    where: {
      restaurantId_phone: {
        restaurantId,
        phone: customerPhone,
      },
    },
  });
  
  if (!customer) {
    customer = await prisma.customer.create({
      data: {
        restaurantId,
        phone: customerPhone,
        name: customerName,
        totalOrders: 0,
      },
    });
  }
  
  // Create order
  const order = await prisma.order.create({
    data: {
      restaurantId,
      customerId: customer.id,
      customerPhone,
      status: 'PENDING',
      totalPrice,
      notes,
      orderItems: {
        create: orderItems,
      },
    },
    include: {
      orderItems: {
        include: {
          menuItem: true,
        },
      },
      customer: true,
    },
  });
  
  // Update customer stats
  await prisma.customer.update({
    where: { id: customer.id },
    data: {
      totalOrders: { increment: 1 },
      lastOrderAt: new Date(),
    },
  });
  
  // Update daily analytics
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  const existingAnalytic = await prisma.dailyAnalytic.findUnique({
    where: {
      restaurantId_date: {
        restaurantId,
        date: today,
      },
    },
  });
  
  if (existingAnalytic) {
    await prisma.dailyAnalytic.update({
      where: {
        restaurantId_date: {
          restaurantId,
          date: today,
        },
      },
      data: {
        totalOrders: { increment: 1 },
        totalRevenue: { increment: totalPrice },
      },
    });
  } else {
    await prisma.dailyAnalytic.create({
      data: {
        restaurantId,
        date: today,
        totalOrders: 1,
        totalRevenue: totalPrice,
      },
    });
  }
  
  return order;
};

export const getOrders = async (restaurantId, status = null, limit = 50, offset = 0) => {
  const where = { restaurantId };
  if (status) {
    where.status = status;
  }
  
  const orders = await prisma.order.findMany({
    where,
    include: {
      orderItems: {
        include: {
          menuItem: true,
        },
      },
      customer: true,
    },
    orderBy: { createdAt: 'desc' },
    take: limit,
    skip: offset,
  });
  
  return orders;
};

export const getOrderById = async (restaurantId, orderId) => {
  const order = await prisma.order.findUnique({
    where: { id: orderId },
    include: {
      orderItems: {
        include: {
          menuItem: true,
        },
      },
      customer: true,
    },
  });
  
  if (!order || order.restaurantId !== restaurantId) {
    throw { status: 404, message: 'Order not found' };
  }
  
  return order;
};

export const updateOrderStatus = async (restaurantId, orderId, status) => {
  const validStatuses = ['PENDING', 'CONFIRMED', 'PREPARING', 'READY', 'DELIVERED', 'CANCELLED'];
  
  if (!validStatuses.includes(status)) {
    throw { status: 400, message: 'Invalid status' };
  }
  
  const order = await prisma.order.findUnique({
    where: { id: orderId },
  });
  
  if (!order || order.restaurantId !== restaurantId) {
    throw { status: 404, message: 'Order not found' };
  }
  
  const updatedOrder = await prisma.order.update({
    where: { id: orderId },
    data: { status },
    include: {
      orderItems: {
        include: {
          menuItem: true,
        },
      },
      customer: true,
    },
  });
  
  return updatedOrder;
};

export const getOrderStats = async (restaurantId, days = 7) => {
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - days);
  startDate.setHours(0, 0, 0, 0);
  
  const orders = await prisma.order.findMany({
    where: {
      restaurantId,
      createdAt: { gte: startDate },
    },
  });
  
  const totalOrders = orders.length;
  const totalRevenue = orders.reduce((sum, order) => sum + order.totalPrice, 0);
  
  return {
    totalOrders,
    totalRevenue,
    averageOrderValue: totalOrders > 0 ? totalRevenue / totalOrders : 0,
  };
};
