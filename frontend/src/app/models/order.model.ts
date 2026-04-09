import { Bouquet } from './bouquet.model';

/**
 * Order model — matches the Order entity from the Spring Boot backend.
 */
export interface Order {
  id: number;
  customerName: string;
  phone: string;
  address: string;
  quantity: number;
  status: string;
  bouquet: Bouquet;
  createdAt: string;
}

/**
 * OrderRequest — what we send TO the backend when placing an order.
 * (matches OrderRequest.java DTO)
 */
export interface OrderRequest {
  customerName: string;
  phone: string;
  address: string;
  bouquetId: number;
  quantity: number;
}
