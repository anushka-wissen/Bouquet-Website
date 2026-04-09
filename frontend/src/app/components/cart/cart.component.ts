import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import { CartService, CartItem } from '../../services/cart.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css'
})
export class CartComponent implements OnInit, OnDestroy {
  cartItems: CartItem[] = [];
  loading = true;
  error = '';
  private sub!: Subscription;

  constructor(
    private cartService: CartService,
    public authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    if (this.authService.isCustomerLoggedIn()) {
      this.loadCart();
    } else {
      this.loading = false;
    }
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }

  loadCart(): void {
    this.loading = true;
    this.cartService.getCartItems().subscribe({
      next: () => {
        // Subscribe to global state for reactive updates
        this.sub = this.cartService.cartItems$.subscribe(items => {
          this.cartItems = items;
        });
        this.loading = false;
      },
      error: () => {
        this.error = 'Failed to load cart.';
        this.loading = false;
      }
    });
  }

  updateQuantity(item: CartItem, delta: number): void {
    const newQty = item.quantity + delta;
    if (newQty < 1) return;
    this.cartService.updateQuantity(item.bouquetId, newQty).subscribe();
  }

  removeItem(bouquetId: number): void {
    this.cartService.removeFromCart(bouquetId).subscribe();
  }

  getItemTotal(item: CartItem): number {
    return (item.bouquetPrice ?? 0) * item.quantity;
  }

  getTotal(): number {
    return this.cartItems.reduce((sum, item: any) => sum + ((item.bouquetPrice || 0) * item.quantity), 0);
  }

  proceedToCheckout(): void {
    this.router.navigate(['/checkout']);
  }
}
