import axios from 'axios';

const API_BASE_URL = '/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
});

// Add token to requests
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth Endpoints
export const authAPI = {
  register: (data) => apiClient.post('/auth/register', data),
  login: (data) => apiClient.post('/auth/login', data),
  getProfile: () => apiClient.get('/auth/profile'),
  updateProfile: (data) => apiClient.put('/auth/profile', data),
  changePassword: (data) => apiClient.post('/auth/change-password', data),
};

// Menu Endpoints
export const menuAPI = {
  getCategories: () => apiClient.get('/menu/categories'),
  createCategory: (data) => apiClient.post('/menu/categories', data),
  updateCategory: (id, data) => apiClient.put(`/menu/categories/${id}`, data),
  deleteCategory: (id) => apiClient.delete(`/menu/categories/${id}`),
  
  getMenuItems: (categoryId) => 
    apiClient.get('/menu/items', { params: { categoryId } }),
  getFullMenu: () => apiClient.get('/menu/full'),
  createMenuItem: (data) => apiClient.post('/menu/items', data),
  updateMenuItem: (id, data) => apiClient.put(`/menu/items/${id}`, data),
  deleteMenuItem: (id) => apiClient.delete(`/menu/items/${id}`),
  toggleAvailability: (id) => apiClient.patch(`/menu/items/${id}/toggle`),
};

// Order Endpoints
export const orderAPI = {
  createOrder: (data) => apiClient.post('/orders', data),
  getOrders: (params) => apiClient.get('/orders', { params }),
  getOrderById: (id) => apiClient.get(`/orders/${id}`),
  updateOrderStatus: (id, status) => 
    apiClient.patch(`/orders/${id}/status`, { status }),
  getOrderStats: (days) => 
    apiClient.get('/orders/stats', { params: { days } }),
};

// Customer Endpoints
export const customerAPI = {
  getCustomers: (params) => apiClient.get('/customers', { params }),
  getCustomerById: (id) => apiClient.get(`/customers/${id}`),
  getTopCustomers: (limit) => 
    apiClient.get('/customers/top', { params: { limit } }),
  updateCustomer: (id, data) => apiClient.put(`/customers/${id}`, data),
};

// Analytics Endpoints
export const analyticsAPI = {
  getDailyAnalytics: (days) => 
    apiClient.get('/analytics/daily', { params: { days } }),
  getTopSellingItems: (limit) => 
    apiClient.get('/analytics/top-items', { params: { limit } }),
  getRevenueStats: (days) => 
    apiClient.get('/analytics/revenue', { params: { days } }),
  getDashboardStats: () => apiClient.get('/analytics/dashboard'),
};

// WhatsApp Endpoints
export const whatsappAPI = {
  getQRCode: () => apiClient.get('/whatsapp/qrcode'),
  getWhatsAppLink: () => apiClient.get('/whatsapp/link'),
  activateWhatsApp: (data) => apiClient.post('/whatsapp/activate', data),
};

export default apiClient;
