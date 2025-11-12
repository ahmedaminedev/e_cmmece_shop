export interface Product {
  id: number;
  name: string;
  category?: string;
  description?: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  stock: number;
  imageUrl: string;
  discount?: number;
}

export interface LastOrder {
  id: string;
  productName: string;
  imageUrl: string;
}

export interface FeaturedProduct {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  imageUrl: string;
  bgColor: string;
}

// New Types
export interface User {
  id: number;
  name: string;
  email: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  customerName: string;
  date: string;
  total: number;
  status: 'Pending' | 'Shipped' | 'Delivered' | 'Cancelled';
  items: CartItem[];
}

export interface Address {
  street: string;
  city: string;
  state: string;
  zip: string;
  country: string;
}

export type ShopPage = 'login' | 'register' | 'store' | 'cart' | 'checkout' | 'confirmation';
export type DashboardPage = 'overview' | 'products' | 'orders';