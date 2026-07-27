import axios from 'axios';
import type { User, Dish, Category, Order, LoginData } from '../types';

const BASE_URL = 'http://localhost:3001';

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
});

export const authApi = {
  login: async (data: LoginData): Promise<User> => {
    const response = await api.get<User[]>('/users', {
      params: { username: data.username, password: data.password }
    });
    return response.data[0] || null;
  },
  getUserById: async (id: number): Promise<User> => {
    const response = await api.get<User>(`/users/${id}`);
    return response.data;
  }
};

export const dishApi = {
  getAll: async (): Promise<Dish[]> => {
    const response = await api.get<Dish[]>('/dishes');
    return response.data;
  },
  getById: async (id: number): Promise<Dish> => {
    const response = await api.get<Dish>(`/dishes/${id}`);
    return response.data;
  },
  create: async (data: Omit<Dish, 'id'>): Promise<Dish> => {
    const response = await api.post<Dish>('/dishes', data);
    return response.data;
  },
  update: async (id: number, data: Partial<Dish>): Promise<Dish> => {
    const response = await api.put<Dish>(`/dishes/${id}`, data);
    return response.data;
  },
  delete: async (id: number): Promise<void> => {
    await api.delete(`/dishes/${id}`);
  },
  getByCategory: async (categoryId: number): Promise<Dish[]> => {
    const response = await api.get<Dish[]>('/dishes', {
      params: { categoryId }
    });
    return response.data;
  }
};

export const categoryApi = {
  getAll: async (): Promise<Category[]> => {
    const response = await api.get<Category[]>('/categories');
    return response.data;
  },
  getById: async (id: number): Promise<Category> => {
    const response = await api.get<Category>(`/categories/${id}`);
    return response.data;
  },
  create: async (data: Omit<Category, 'id'>): Promise<Category> => {
    const response = await api.post<Category>('/categories', data);
    return response.data;
  },
  update: async (id: number, data: Partial<Category>): Promise<Category> => {
    const response = await api.put<Category>(`/categories/${id}`, data);
    return response.data;
  },
  delete: async (id: number): Promise<void> => {
    await api.delete(`/categories/${id}`);
  }
};

export const orderApi = {
  getAll: async (): Promise<Order[]> => {
    const response = await api.get<Order[]>('/orders');
    return response.data;
  },
  getById: async (id: number): Promise<Order> => {
    const response = await api.get<Order>(`/orders/${id}`);
    return response.data;
  },
  getByUserId: async (userId: number): Promise<Order[]> => {
    const response = await api.get<Order[]>('/orders', {
      params: { userId }
    });
    return response.data;
  },
  create: async (data: Omit<Order, 'id'>): Promise<Order> => {
    const response = await api.post<Order>('/orders', data);
    return response.data;
  },
  updateStatus: async (id: number, status: Order['status']): Promise<Order> => {
    const response = await api.patch<Order>(`/orders/${id}`, { 
      status,
      ...(status === 'completed' && { completeTime: new Date().toLocaleString('zh-CN') })
    });
    return response.data;
  }
};

export default api;
