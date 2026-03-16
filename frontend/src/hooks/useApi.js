import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import * as apiClient from '../api/client';

// Auth hooks
export const useLogin = () => {
  return useMutation({
    mutationFn: (credentials) => apiClient.authAPI.login(credentials),
  });
};

export const useRegister = () => {
  return useMutation({
    mutationFn: (data) => apiClient.authAPI.register(data),
  });
};

export const useProfile = () => {
  return useQuery({
    queryKey: ['profile'],
    queryFn: () => apiClient.authAPI.getProfile(),
    enabled: !!localStorage.getItem('token'),
  });
};

export const useUpdateProfile = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data) => apiClient.authAPI.updateProfile(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['profile'] });
    },
  });
};

// Menu hooks
export const useCategories = () => {
  return useQuery({
    queryKey: ['categories'],
    queryFn: () => apiClient.menuAPI.getCategories(),
    enabled: !!localStorage.getItem('token'),
  });
};

export const useCreateCategory = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data) => apiClient.menuAPI.createCategory(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['categories'] });
    },
  });
};

export const useMenuItems = (categoryId) => {
  return useQuery({
    queryKey: ['menuItems', categoryId],
    queryFn: () => apiClient.menuAPI.getMenuItems(categoryId),
    enabled: !!localStorage.getItem('token'),
  });
};

export const useFullMenu = () => {
  return useQuery({
    queryKey: ['fullMenu'],
    queryFn: () => apiClient.menuAPI.getFullMenu(),
    enabled: !!localStorage.getItem('token'),
  });
};

export const useCreateMenuItem = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data) => apiClient.menuAPI.createMenuItem(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['categories'] });
      queryClient.invalidateQueries({ queryKey: ['fullMenu'] });
    },
  });
};

export const useUpdateMenuItem = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }) => 
      apiClient.menuAPI.updateMenuItem(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['fullMenu'] });
    },
  });
};

export const useDeleteMenuItem = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id) => apiClient.menuAPI.deleteMenuItem(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['fullMenu'] });
    },
  });
};

// Order hooks
export const useOrders = (params) => {
  return useQuery({
    queryKey: ['orders', params],
    queryFn: () => apiClient.orderAPI.getOrders(params),
    enabled: !!localStorage.getItem('token'),
  });
};

export const useOrderById = (id) => {
  return useQuery({
    queryKey: ['order', id],
    queryFn: () => apiClient.orderAPI.getOrderById(id),
    enabled: !!localStorage.getItem('token') && !!id,
  });
};

export const useUpdateOrderStatus = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, status }) => 
      apiClient.orderAPI.updateOrderStatus(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['orders'] });
    },
  });
};

// Customer hooks
export const useCustomers = (params) => {
  return useQuery({
    queryKey: ['customers', params],
    queryFn: () => apiClient.customerAPI.getCustomers(params),
    enabled: !!localStorage.getItem('token'),
  });
};

export const useTopCustomers = (limit = 10) => {
  return useQuery({
    queryKey: ['topCustomers', limit],
    queryFn: () => apiClient.customerAPI.getTopCustomers(limit),
    enabled: !!localStorage.getItem('token'),
  });
};

// Analytics hooks
export const useDashboardStats = () => {
  return useQuery({
    queryKey: ['dashboardStats'],
    queryFn: () => apiClient.analyticsAPI.getDashboardStats(),
    enabled: !!localStorage.getItem('token'),
  });
};

export const useDailyAnalytics = (days = 30) => {
  return useQuery({
    queryKey: ['dailyAnalytics', days],
    queryFn: () => apiClient.analyticsAPI.getDailyAnalytics(days),
    enabled: !!localStorage.getItem('token'),
  });
};

export const useTopSellingItems = (limit = 10) => {
  return useQuery({
    queryKey: ['topSellingItems', limit],
    queryFn: () => apiClient.analyticsAPI.getTopSellingItems(limit),
    enabled: !!localStorage.getItem('token'),
  });
};

export const useRevenueStats = (days = 30) => {
  return useQuery({
    queryKey: ['revenueStats', days],
    queryFn: () => apiClient.analyticsAPI.getRevenueStats(days),
    enabled: !!localStorage.getItem('token'),
  });
};

// WhatsApp hooks
export const useQRCode = () => {
  return useQuery({
    queryKey: ['qrcode'],
    queryFn: () => apiClient.whatsappAPI.getQRCode(),
    enabled: !!localStorage.getItem('token'),
  });
};

export const useWhatsAppLink = () => {
  return useQuery({
    queryKey: ['whatsappLink'],
    queryFn: () => apiClient.whatsappAPI.getWhatsAppLink(),
    enabled: !!localStorage.getItem('token'),
  });
};
