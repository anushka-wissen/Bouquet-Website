import { Bouquet } from './bouquet.model';

export interface OrderItem {
  id: number;
  bouquet: Bouquet;
  quantity: number;
}

export interface Order {
  id: number;
  userId: number;
  customerName: string;
  email: string;
  phone: string;
  address: string;
  status: string;
  orderItems: OrderItem[];
  createdAt: string;
}

export interface CheckoutItemRequest {
  bouquetId: number;
  quantity: number;
}

export interface CheckoutRequest {
  userId: number;
  customerName: string;
  email: string;
  phone: string;
  address: string;
  items: CheckoutItemRequest[];
}

/** @deprecated Use CheckoutRequest instead */
export interface OrderRequest {
  customerName: string;
  phone: string;
  address: string;
  bouquetId: number;
  quantity: number;
}
