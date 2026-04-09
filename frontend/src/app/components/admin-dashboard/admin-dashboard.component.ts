import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { BouquetService } from '../../services/bouquet.service';
import { OrderService } from '../../services/order.service';
import { AuthService } from '../../services/auth.service';
import { Order } from '../../models/order.model';
import { Bouquet } from '../../models/bouquet.model';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-dashboard.component.html',
  styleUrl: './admin-dashboard.component.css'
})
export class AdminDashboardComponent implements OnInit {
  // Which tab is active: 'orders' or 'add-bouquet'
  activeTab: 'orders' | 'add-bouquet' = 'orders';

  // Orders data
  orders: Order[] = [];
  ordersLoading = true;

  // Add Bouquet form fields
  newBouquet = { name: '', description: '', price: null as number | null, imageUrl: '', available: true };
  saving = false;
  saveSuccess = false;
  saveError = '';

  // Stats
  get pendingCount()   { return this.orders.filter(o => o.status === 'PENDING').length; }
  get confirmedCount() { return this.orders.filter(o => o.status === 'CONFIRMED').length; }
  get totalRevenue(): number {
    return this.orders.reduce((sum, o) => sum + this.getOrderTotal(o), 0);
  }

  /**
   * Returns the line-total for one order.
   * Using (o.bouquet?.price ?? 0) gives us compile-time safety (no
   * "possibly undefined" error) AND runtime safety if the API ever
   * returns an order whose bouquet is missing.
   */
  getOrderTotal(order: Order): number {
    return (order.bouquet ? order.bouquet.price : 0) * order.quantity;
  }

  constructor(
    private bouquetService: BouquetService,
    private orderService: OrderService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadOrders();
  }

  loadOrders(): void {
    this.ordersLoading = true;
    this.orderService.getAllOrders().subscribe({
      next: (data) => { this.orders = data; this.ordersLoading = false; },
      error: () => { this.ordersLoading = false; }
    });
  }

  onAddBouquet(): void {
    if (!this.newBouquet.name || !this.newBouquet.price) return;
    this.saving = true;
    this.saveSuccess = false;
    this.saveError = '';

    this.bouquetService.createBouquet({
      name: this.newBouquet.name,
      description: this.newBouquet.description,
      price: this.newBouquet.price,
      imageUrl: this.newBouquet.imageUrl,
      available: this.newBouquet.available
    } as Partial<Bouquet>).subscribe({
      next: () => {
        this.saving = false;
        this.saveSuccess = true;
        // Reset form
        this.newBouquet = { name: '', description: '', price: null, imageUrl: '', available: true };
      },
      error: (err) => {
        this.saving = false;
        this.saveError = err.error?.error || 'Failed to add bouquet. Please try again.';
      }
    });
  }

  updateStatus(orderId: number, status: string): void {
    this.orderService.updateStatus(orderId, status).subscribe({
      next: (updated) => {
        // Update the order in the local list without refetching
        const idx = this.orders.findIndex(o => o.id === orderId);
        if (idx !== -1) this.orders[idx] = updated;
      }
    });
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/']);
  }

  formatDate(dateStr: string): string {
    return new Date(dateStr).toLocaleDateString('en-IN', {
      day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
    });
  }
}
