import jwt from 'jsonwebtoken';
import { config } from '../config/config.js';

export const generateToken = (restaurantId) => {
  return jwt.sign(
    { restaurantId },
    config.jwt.secret,
    { expiresIn: config.jwt.expiry }
  );
};

export const verifyToken = (token) => {
  try {
    return jwt.verify(token, config.jwt.secret);
  } catch (error) {
    return null;
  }
};

export const decodeToken = (token) => {
  try {
    return jwt.decode(token);
  } catch (error) {
    return null;
  }
};
