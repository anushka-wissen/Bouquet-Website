import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css'
})
export class CartComponent implements OnInit {
  cartItems: any[] = [];
  loading = true;
  error = '';

  constructor(
    private cartService: CartService,
    public authService: AuthService
  ) {}

  ngOnInit(): void {
    if (this.authService.isCustomerLoggedIn()) {
      this.loadCart();
    } else {
      this.loading = false;
    }
  }

  loadCart(): void {
    this.loading = true;
    this.cartService.getCartItems().subscribe({
      next: (items) => {
        this.cartItems = items;
        this.loading = false;
      },
      error: () => {
        this.error = 'Failed to load cart.';
        this.loading = false;
      }
    });
  }

  updateQuantity(item: any, delta: number): void {
    const newQty = item.quantity + delta;
    if (newQty < 1) return;

    // Optimistic update
    item.quantity = newQty;
    this.cartService.updateQuantity(item.bouquetId, newQty).subscribe({
      error: () => {
        // Revert on failure
        item.quantity -= delta;
      }
    });
  }

  removeItem(bouquetId: number): void {
    // Optimistic remove
    const idx = this.cartItems.findIndex(i => i.bouquetId === bouquetId);
    const item = this.cartItems[idx];
    this.cartItems.splice(idx, 1);

    this.cartService.removeFromCart(bouquetId).subscribe({
      error: () => {
        // Revert on failure
        this.cartItems.splice(idx, 0, item);
      }
    });
  }

  getTotal(): number {
    return this.cartItems.reduce((sum, item) => sum + (item.bouquetPrice * item.quantity), 0);
  }

  proceedToCheckout(): void {
    alert('Checkout flow not implemented yet. Keeping it simple and clean!');
  }
}
