import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { UserService, UserProfile } from '../../services/user.service';
import { OrderService } from '../../services/order.service';
import { Order } from '../../models/order.model';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent implements OnInit {
  user: UserProfile | null = null;
  orders: Order[] = [];
  loading = true;
  ordersLoading = true;

  editing = false;
  editForm = { name: '', email: '' };
  editError = '';
  editSuccess = false;
  saving = false;

  constructor(
    private authService: AuthService,
    private userService: UserService,
    private orderService: OrderService,
    private router: Router
  ) {}

  ngOnInit(): void {
    if (!this.authService.isCustomerLoggedIn()) {
      this.router.navigate(['/login']);
      return;
    }

    const userId = this.authService.getCustomerUserId();
    if (!userId) return;

    this.userService.getUser(userId).subscribe({
      next: (user) => {
        this.user = user;
        this.editForm = { name: user.name, email: user.email };
        this.loading = false;
      },
      error: () => { this.loading = false; }
    });

    this.orderService.getOrdersByUser(userId).subscribe({
      next: (orders) => { this.orders = orders; this.ordersLoading = false; },
      error: () => { this.ordersLoading = false; }
    });
  }

  startEditing(): void {
    this.editing = true;
    this.editError = '';
    this.editSuccess = false;
    if (this.user) {
      this.editForm = { name: this.user.name, email: this.user.email };
    }
  }

  cancelEditing(): void {
    this.editing = false;
    this.editError = '';
  }

  saveProfile(): void {
    if (!this.user || !this.editForm.name || !this.editForm.email) {
      this.editError = 'Name and email are required.';
      return;
    }
    this.saving = true;
    this.editError = '';

    this.userService.updateUser(this.user.id, this.editForm).subscribe({
      next: (updated) => {
        this.user = updated;
        this.editing = false;
        this.saving = false;
        this.editSuccess = true;
        localStorage.setItem('customer_name', updated.name);
        setTimeout(() => this.editSuccess = false, 3000);
      },
      error: (err) => {
        this.saving = false;
        this.editError = err.error?.error || 'Failed to update profile.';
      }
    });
  }

  getOrderTotal(order: Order): number {
    if (!order.orderItems || order.orderItems.length === 0) return 0;
    return order.orderItems.reduce((sum, item) =>
      sum + (item.bouquet ? item.bouquet.price : 0) * item.quantity, 0);
  }

  getItemCount(order: Order): number {
    if (!order.orderItems) return 0;
    return order.orderItems.reduce((sum, item) => sum + item.quantity, 0);
  }

  getFirstBouquetImage(order: Order): string {
    if (order.orderItems && order.orderItems.length > 0 && order.orderItems[0].bouquet) {
      return order.orderItems[0].bouquet.imageUrl;
    }
    return '';
  }

  formatDate(dateStr: string): string {
    if (!dateStr) return '';
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  }
}
