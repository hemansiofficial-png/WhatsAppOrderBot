import prisma from '../config/database.js';

export const getCustomers = async (restaurantId, limit = 100, offset = 0) => {
  const customers = await prisma.customer.findMany({
    where: { restaurantId },
    skip: offset,
    take: limit,
    orderBy: { lastOrderAt: 'desc' },
    include: {
      _count: {
        select: { orders: true },
      },
    },
  });
  
  return customers;
};

export const getCustomerById = async (restaurantId, customerId) => {
  const customer = await prisma.customer.findUnique({
    where: { id: customerId },
    include: {
      orders: {
        include: {
          orderItems: {
            include: {
              menuItem: true,
            },
          },
        },
        orderBy: { createdAt: 'desc' },
      },
    },
  });
  
  if (!customer || customer.restaurantId !== restaurantId) {
    throw { status: 404, message: 'Customer not found' };
  }
  
  return customer;
};

export const getTopCustomers = async (restaurantId, limit = 10) => {
  const customers = await prisma.customer.findMany({
    where: { restaurantId },
    orderBy: { totalOrders: 'desc' },
    take: limit,
  });
  
  return customers;
};

export const updateCustomer = async (restaurantId, customerId, name) => {
  const customer = await prisma.customer.findUnique({
    where: { id: customerId },
  });
  
  if (!customer || customer.restaurantId !== restaurantId) {
    throw { status: 404, message: 'Customer not found' };
  }
  
  const updated = await prisma.customer.update({
    where: { id: customerId },
    data: { name },
  });
  
  return updated;
};
