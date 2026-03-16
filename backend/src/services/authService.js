import prisma from '../config/database.js';
import { hashPassword, comparePassword } from '../utils/password.js';
import { generateToken } from '../utils/jwt.js';
import { validateEmail, validatePassword, validatePhone } from '../utils/validation.js';

export const registerRestaurant = async (name, email, password, phone, address) => {
  // Validation
  if (!validateEmail(email)) {
    throw { status: 400, message: 'Invalid email format' };
  }
  
  if (!validatePassword(password)) {
    throw { status: 400, message: 'Password must be at least 8 characters with uppercase, lowercase, and number' };
  }
  
  if (!validatePhone(phone)) {
    throw { status: 400, message: 'Invalid phone format' };
  }
  
  // Check if email exists
  const existingRestaurant = await prisma.restaurant.findUnique({
    where: { email },
  });
  
  if (existingRestaurant) {
    throw { status: 400, message: 'Email already registered' };
  }
  
  // Hash password
  const passwordHash = await hashPassword(password);
  
  // Create restaurant
  const restaurant = await prisma.restaurant.create({
    data: {
      name,
      email,
      passwordHash,
      phone,
      address,
    },
  });
  
  // Generate token
  const token = generateToken(restaurant.id);
  
  return {
    id: restaurant.id,
    name: restaurant.name,
    email: restaurant.email,
    phone: restaurant.phone,
    token,
  };
};

export const loginRestaurant = async (email, password) => {
  if (!validateEmail(email)) {
    throw { status: 400, message: 'Invalid email format' };
  }
  
  const restaurant = await prisma.restaurant.findUnique({
    where: { email },
  });
  
  if (!restaurant) {
    throw { status: 401, message: 'Invalid credentials' };
  }
  
  const isPasswordValid = await comparePassword(password, restaurant.passwordHash);
  
  if (!isPasswordValid) {
    throw { status: 401, message: 'Invalid credentials' };
  }
  
  const token = generateToken(restaurant.id);
  
  return {
    id: restaurant.id,
    name: restaurant.name,
    email: restaurant.email,
    phone: restaurant.phone,
    plan: restaurant.plan,
    whatsappActive: restaurant.whatsappActive,
    token,
  };
};

export const getRestaurantProfile = async (restaurantId) => {
  const restaurant = await prisma.restaurant.findUnique({
    where: { id: restaurantId },
    select: {
      id: true,
      name: true,
      email: true,
      phone: true,
      address: true,
      plan: true,
      logo: true,
      whatsappActive: true,
      createdAt: true,
    },
  });
  
  if (!restaurant) {
    throw { status: 404, message: 'Restaurant not found' };
  }
  
  return restaurant;
};

export const updateRestaurantProfile = async (restaurantId, updates) => {
  const restaurant = await prisma.restaurant.update({
    where: { id: restaurantId },
    data: updates,
    select: {
      id: true,
      name: true,
      email: true,
      phone: true,
      address: true,
      plan: true,
      logo: true,
      whatsappActive: true,
    },
  });
  
  return restaurant;
};

export const updatePassword = async (restaurantId, currentPassword, newPassword) => {
  if (!validatePassword(newPassword)) {
    throw { status: 400, message: 'Password must be at least 8 characters with uppercase, lowercase, and number' };
  }
  
  const restaurant = await prisma.restaurant.findUnique({
    where: { id: restaurantId },
  });
  
  if (!restaurant) {
    throw { status: 404, message: 'Restaurant not found' };
  }
  
  const isPasswordValid = await comparePassword(currentPassword, restaurant.passwordHash);
  
  if (!isPasswordValid) {
    throw { status: 401, message: 'Current password is incorrect' };
  }
  
  const passwordHash = await hashPassword(newPassword);
  
  await prisma.restaurant.update({
    where: { id: restaurantId },
    data: { passwordHash },
  });
  
  return { message: 'Password updated successfully' };
};
