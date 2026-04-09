import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CartService, CartItem } from '../../services/cart.service';
import { OrderService } from '../../services/order.service';
import { AuthService } from '../../services/auth.service';
import { CheckoutRequest } from '../../models/order.model';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './checkout.component.html',
  styleUrl: './checkout.component.css'
})
export class CheckoutComponent implements OnInit {
  cartItems: CartItem[] = [];
  loading = true;
  placing = false;
  error = '';
  success = false;
  orderId: number | null = null;

  form = {
    customerName: '',
    email: '',
    phone: '',
    address: ''
  };

  constructor(
    private cartService: CartService,
    private orderService: OrderService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    if (!this.authService.isCustomerLoggedIn()) {
      this.router.navigate(['/login']);
      return;
    }

    this.form.customerName = this.authService.getCustomerName() || '';

    this.cartService.getCartItems().subscribe({
      next: (items) => {
        this.cartItems = items;
        this.loading = false;
        if (items.length === 0) {
          this.router.navigate(['/cart']);
        }
      },
      error: () => {
        this.error = 'Failed to load cart items.';
        this.loading = false;
      }
    });
  }

  getItemTotal(item: CartItem): number {
    return (item.bouquetPrice ?? 0) * item.quantity;
  }

  getTotal(): number {
    return this.cartItems.reduce((sum, item) => sum + this.getItemTotal(item), 0);
  }

  placeOrder(): void {
    if (!this.form.customerName || !this.form.email || !this.form.phone || !this.form.address) {
      this.error = 'Please fill in all fields.';
      return;
    }

    this.placing = true;
    this.error = '';

    const request: CheckoutRequest = {
      userId: this.authService.getCustomerUserId()!,
      customerName: this.form.customerName,
      email: this.form.email,
      phone: this.form.phone,
      address: this.form.address,
      items: this.cartItems.map(item => ({
        bouquetId: item.bouquetId,
        quantity: item.quantity
      }))
    };

    this.orderService.placeOrder(request).subscribe({
      next: (order) => {
        this.placing = false;
        this.success = true;
        this.orderId = order.id;
        this.cartService.clearCart();
      },
      error: (err) => {
        this.placing = false;
        this.error = err.error?.error || 'Failed to place order. Please try again.';
      }
    });
  }
}
