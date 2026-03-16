import prisma from '../config/database.js';

export const getDailyAnalytics = async (restaurantId, days = 30) => {
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - days);
  startDate.setHours(0, 0, 0, 0);
  
  const analytics = await prisma.dailyAnalytic.findMany({
    where: {
      restaurantId,
      date: { gte: startDate },
    },
    orderBy: { date: 'asc' },
  });
  
  return analytics;
};

export const getTopSellingItems = async (restaurantId, limit = 10) => {
  const topItems = await prisma.orderItem.groupBy({
    by: ['menuItemId'],
    where: {
      order: {
        restaurantId,
      },
    },
    _sum: {
      quantity: true,
    },
    orderBy: {
      _sum: {
        quantity: 'desc',
      },
    },
    take: limit,
  });
  
  // Get menu item details
  const items = await Promise.all(
    topItems.map(async (item) => {
      const menuItem = await prisma.menuItem.findUnique({
        where: { id: item.menuItemId },
      });
      return {
        menuItemId: item.menuItemId,
        name: menuItem?.name || 'Unknown',
        quantity: item._sum.quantity,
      };
    })
  );
  
  return items;
};

export const getRevenueStats = async (restaurantId, days = 30) => {
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - days);
  startDate.setHours(0, 0, 0, 0);
  
  const analytics = await prisma.dailyAnalytic.findMany({
    where: {
      restaurantId,
      date: { gte: startDate },
    },
  });
  
  const totalRevenue = analytics.reduce((sum, day) => sum + day.totalRevenue, 0);
  const totalOrders = analytics.reduce((sum, day) => sum + day.totalOrders, 0);
  const averageRevenue = analytics.length > 0 ? totalRevenue / analytics.length : 0;
  
  return {
    totalRevenue,
    totalOrders,
    averageRevenue,
    totalDays: analytics.length,
  };
};

export const getDashboardStats = async (restaurantId) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  // Today's stats
  const todayAnalytic = await prisma.dailyAnalytic.findUnique({
    where: {
      restaurantId_date: {
        restaurantId,
        date: today,
      },
    },
  });
  
  // Recent orders
  const recentOrders = await prisma.order.findMany({
    where: { restaurantId },
    orderBy: { createdAt: 'desc' },
    take: 5,
    include: {
      customer: true,
      orderItems: true,
    },
  });
  
  // Total customers
  const totalCustomers = await prisma.customer.count({
    where: { restaurantId },
  });
  
  // 7-day stats
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
  sevenDaysAgo.setHours(0, 0, 0, 0);
  
  const sevenDayAnalytics = await prisma.dailyAnalytic.findMany({
    where: {
      restaurantId,
      date: { gte: sevenDaysAgo },
    },
  });
  
  const sevenDayRevenue = sevenDayAnalytics.reduce((sum, day) => sum + day.totalRevenue, 0);
  const sevenDayOrders = sevenDayAnalytics.reduce((sum, day) => sum + day.totalOrders, 0);
  
  return {
    today: {
      revenue: todayAnalytic?.totalRevenue || 0,
      orders: todayAnalytic?.totalOrders || 0,
    },
    sevenDays: {
      revenue: sevenDayRevenue,
      orders: sevenDayOrders,
    },
    totalCustomers,
    recentOrders,
  };
};
