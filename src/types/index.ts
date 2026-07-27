export interface User {
  id: number;
  username: string;
  password: string;
  name: string;
  role: 'admin' | 'user';
  email: string;
}

export interface Category {
  id: number;
  name: string;
  icon: string;
}

export interface Dish {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  categoryId: number;
  stock: number;
  sales: number;
  isRecommended: boolean;
}

export interface CartItem {
  dishId: number;
  dishName: string;
  quantity: number;
  price: number;
  image: string;
}

export interface OrderItem {
  dishId: number;
  dishName: string;
  quantity: number;
  price: number;
}

export interface Order {
  id: number;
  userId: number;
  userName: string;
  items: OrderItem[];
  totalAmount: number;
  status: 'pending' | 'processing' | 'completed' | 'cancelled';
  createTime: string;
  completeTime: string | null;
}

export interface LoginData {
  username: string;
  password: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}

export interface CartState {
  items: CartItem[];
  totalAmount: number;
  totalCount: number;
}
