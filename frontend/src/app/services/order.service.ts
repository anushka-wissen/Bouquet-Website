import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Order, OrderRequest } from '../models/order.model';

/**
 * OrderService — handles all HTTP calls related to orders.
 */
@Injectable({ providedIn: 'root' })
export class OrderService {

  private apiUrl = 'http://localhost:8080/api/orders';

  constructor(private http: HttpClient) {}

  /**
   * POST /api/orders — places a new order (public endpoint)
   */
  placeOrder(orderRequest: OrderRequest): Observable<Order> {
    return this.http.post<Order>(this.apiUrl, orderRequest);
  }

  /**
   * GET /api/orders — fetches all orders for admin panel
   * Requires admin token (added automatically by auth interceptor)
   */
  getAllOrders(): Observable<Order[]> {
    return this.http.get<Order[]>(this.apiUrl);
  }

  /**
   * PATCH /api/orders/:id/status — updates order status (admin)
   */
  updateStatus(id: number, status: string): Observable<Order> {
    return this.http.patch<Order>(`${this.apiUrl}/${id}/status`, { status });
  }
}
