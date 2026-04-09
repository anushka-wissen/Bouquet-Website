import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class CartService {
  private apiUrl = 'http://localhost:8080/api/cart';

  constructor(private http: HttpClient) {}

  private getUserId(): string | null {
    return localStorage.getItem('customer_userId');
  }

  getCartItems(): Observable<any[]> {
    const userId = this.getUserId();
    if (!userId) return new Observable(sub => sub.next([]));
    return this.http.get<any[]>(`${this.apiUrl}?userId=${userId}`);
  }

  addToCart(bouquetId: number, quantity: number = 1): Observable<any> {
    const userId = this.getUserId();
    if (!userId) throw new Error('User not logged in');
    return this.http.post<any>(`${this.apiUrl}/add`, { userId, bouquetId, quantity });
  }

  updateQuantity(bouquetId: number, quantity: number): Observable<any> {
    const userId = this.getUserId();
    if (!userId) throw new Error('User not logged in');
    return this.http.put<any>(`${this.apiUrl}/update`, { userId, bouquetId, quantity });
  }

  removeFromCart(bouquetId: number): Observable<any> {
    const userId = this.getUserId();
    if (!userId) throw new Error('User not logged in');
    return this.http.delete<any>(`${this.apiUrl}/remove?userId=${userId}&bouquetId=${bouquetId}`);
  }
}
