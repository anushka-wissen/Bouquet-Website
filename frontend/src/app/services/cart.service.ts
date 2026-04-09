import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';

export interface CartItem {
  id?: number;
  bouquetId: number;
  bouquetName?: string;
  bouquetPrice?: number;
  bouquetImageUrl?: string;
  quantity: number;
}

@Injectable({ providedIn: 'root' })
export class CartService {
  private apiUrl = 'http://localhost:8080/api/cart';

  /** Global in-memory cart state — single source of truth */
  private cartItemsSubject = new BehaviorSubject<CartItem[]>([]);
  cartItems$ = this.cartItemsSubject.asObservable();

  private loaded = false;

  constructor(private http: HttpClient) {}

  private getUserId(): string | null {
    return localStorage.getItem('customer_userId');
  }

  /** Returns the current quantity for a bouquet from the global state */
  getQuantity(bouquetId: number): number {
    const item = this.cartItemsSubject.value.find(i => i.bouquetId === bouquetId);
    return item ? item.quantity : 0;
  }

  /** Load cart from backend and populate the global state (called once) */
  loadCart(): void {
    const userId = this.getUserId();
    if (!userId) {
      this.cartItemsSubject.next([]);
      this.loaded = true;
      return;
    }
    this.http.get<CartItem[]>(`${this.apiUrl}?userId=${userId}`).subscribe({
      next: (items) => {
        this.cartItemsSubject.next(items);
        this.loaded = true;
      },
      error: () => {
        this.cartItemsSubject.next([]);
        this.loaded = true;
      }
    });
  }

  /** Ensure the cart is loaded at least once */
  ensureLoaded(): void {
    if (!this.loaded) {
      this.loadCart();
    }
  }

  /** Force-refresh from backend */
  refreshCart(): Observable<CartItem[]> {
    const userId = this.getUserId();
    if (!userId) {
      this.cartItemsSubject.next([]);
      return new Observable(sub => { sub.next([]); sub.complete(); });
    }
    return this.http.get<CartItem[]>(`${this.apiUrl}?userId=${userId}`).pipe(
      tap(items => this.cartItemsSubject.next(items))
    );
  }

  getCartItems(): Observable<CartItem[]> {
    const userId = this.getUserId();
    if (!userId) return new Observable(sub => { sub.next([]); sub.complete(); });
    return this.http.get<CartItem[]>(`${this.apiUrl}?userId=${userId}`).pipe(
      tap(items => this.cartItemsSubject.next(items))
    );
  }

  addToCart(bouquetId: number, quantity: number = 1): Observable<any> {
    const userId = this.getUserId();
    if (!userId) throw new Error('User not logged in');

    // Optimistic: update local state immediately
    const current = this.cartItemsSubject.value;
    const existing = current.find(i => i.bouquetId === bouquetId);
    if (existing) {
      existing.quantity += quantity;
      this.cartItemsSubject.next([...current]);
    } else {
      this.cartItemsSubject.next([...current, { bouquetId, quantity }]);
    }

    return this.http.post<any>(`${this.apiUrl}/add`, { userId, bouquetId, quantity }).pipe(
      tap(() => {
        // Sync from server to get full item details
        this.loadCart();
      })
    );
  }

  updateQuantity(bouquetId: number, quantity: number): Observable<any> {
    const userId = this.getUserId();
    if (!userId) throw new Error('User not logged in');

    // Optimistic update
    const current = this.cartItemsSubject.value;
    const item = current.find(i => i.bouquetId === bouquetId);
    if (item) {
      item.quantity = quantity;
      this.cartItemsSubject.next([...current]);
    }

    return this.http.put<any>(`${this.apiUrl}/update`, { userId, bouquetId, quantity });
  }

  removeFromCart(bouquetId: number): Observable<any> {
    const userId = this.getUserId();
    if (!userId) throw new Error('User not logged in');

    // Optimistic remove
    const current = this.cartItemsSubject.value.filter(i => i.bouquetId !== bouquetId);
    this.cartItemsSubject.next(current);

    return this.http.delete<any>(`${this.apiUrl}/remove?userId=${userId}&bouquetId=${bouquetId}`);
  }

  /** Clear local state on logout */
  clearCart(): void {
    this.cartItemsSubject.next([]);
    this.loaded = false;
  }
}
