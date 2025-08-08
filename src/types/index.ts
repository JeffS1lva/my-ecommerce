export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  category: string;
  rating: number;
  stockQuantity: number;
  stock?: number | string;
  selectedSize?: string; // Add this
  selectedColor?: string; // Add this
  sizes: string[];
  colors: string[];
}

export interface ProductFormData {
  name: string;
  description: string;
  price: number;
  stockQuantity: number;
  category: string;
  imageUrl: string;
  sizes: string[]; // Adicionado
  colors: string[]; // Adicionado
}

export interface ProductOverviewProps {
  user: User | null;
  onAddToCart: (product: Product) => void;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Category {
  id: string;
  name: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: "admin" | "user";
  createdAt: string;
  updatedAt?: string;
  isOnline?: boolean;
  lastActive?: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface Stats {
  totalUsers: number;
  adminCount: number;
  userCount: number;
  usersRegisteredToday: number;
  lastUpdate: string;
  activeUsers?: number;
  growth?: number;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  message: string;
  data?: T;
  users?: User[];
  stats?: Stats;
  count?: number;
  token?: string;
  user?: { role: string };
  [key: string]: unknown;
}

// Types and Interfaces
export interface Stats {
  totalUsers: number;
  adminCount: number;
  userCount: number;
  usersRegisteredToday: number;
  lastUpdate: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: "admin" | "user";
  createdAt: string;
  updatedAt?: string;
}

export interface AdminDashboardProps {
  onBack?: () => void;
}

export interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: "login" | "register";
  onSwitchType: () => void;
  onAuthSuccess?: (user: User) => void;
}

export interface FormData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export interface FormErrors {
  name?: string;
  description?: string;
  price?: string;
  stockQuantity?: string;
  category?: string;
  imageUrl?: string;
  sizes?: string; // Adicionado
  colors?: string; // Adicionado
  general?: string;
}

export interface ApiError {
  success: false;
  message: string;
  errors?: Array<{
    msg: string;
    param: string;
  }>;
}
export interface ApiProduct {
  id: string;
  title?: string;
  name?: string;
  description: string;
  price: number;
  category: string;
  image: string;
  stock?: number;
  stockQuantity?: number;
  imageUrl?: string;
  rating?: number;
  [key: string]: unknown; // For any additional properties
}

export interface ApiSuccess {
  success: true;
  message: string;
  user: {
    id: string;
    name: string;
    email: string;
    role: "admin" | "user";
    createdAt: string;
  };
  token?: string; // Token só vem no login
}

export interface ServerError {
  param?: string;
  msg: string;
}

export interface ErrorResponse {
  response?: {
    data?: {
      message?: string;
      errors?: ServerError[];
    };
  };
}

export interface HomeProps {
  onNavigateToProducts: () => void;
}

export interface OrderItem {
  id: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

export interface Order {
  id: string;
  customerName: string;
  customerEmail: string;
  status: "pending" | "processing" | "completed" | "cancelled";
  totalAmount: number;
  items: OrderItem[];
  createdAt: string;
  updatedAt: string;
}

// Estender o tipo TabType
export type ExtendedTabType = TabType | "orders";

export type TabType = "dashboard" | "users";

export type ActiveSection = "users" | "products" | "revenue";
