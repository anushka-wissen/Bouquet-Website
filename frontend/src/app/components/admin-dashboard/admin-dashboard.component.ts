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
  // Which tab is active
  activeTab: 'orders' | 'bouquets' = 'orders';

  // Orders data
  orders: Order[] = [];
  ordersLoading = true;

  // Bouquets data
  bouquets: Bouquet[] = [];
  bouquetsLoading = true;

  // Add / Edit Bouquet form
  showBouquetForm = false;
  editingBouquet: Bouquet | null = null;
  bouquetForm = { name: '', description: '', price: null as number | null, imageUrl: '', available: true };
  saving = false;
  saveSuccess = false;
  saveError = '';

  // Stats
  get processingCount() { return this.orders.filter(o => o.status === 'PROCESSING').length; }
  get shippedCount()    { return this.orders.filter(o => o.status === 'SHIPPED').length; }
  get deliveredCount()  { return this.orders.filter(o => o.status === 'DELIVERED').length; }
  get cancelledCount()  { return this.orders.filter(o => o.status === 'CANCELLED').length; }
  get totalRevenue(): number {
    return this.orders.reduce((sum, o) => sum + this.getOrderTotal(o), 0);
  }

  getOrderTotal(order: Order): number {
    if (order.orderItems && order.orderItems.length > 0) {
      return order.orderItems.reduce((sum, item) =>
        sum + (item.bouquet ? item.bouquet.price : 0) * item.quantity, 0);
    }
    return 0;
  }

  constructor(
    private bouquetService: BouquetService,
    private orderService: OrderService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadOrders();
    this.loadBouquets();
  }

  loadOrders(): void {
    this.ordersLoading = true;
    this.orderService.getAllOrders().subscribe({
      next: (data) => { this.orders = data; this.ordersLoading = false; },
      error: () => { this.ordersLoading = false; }
    });
  }

  loadBouquets(): void {
    this.bouquetsLoading = true;
    this.bouquetService.getAllBouquetsAdmin().subscribe({
      next: (data) => { this.bouquets = data; this.bouquetsLoading = false; },
      error: () => { this.bouquetsLoading = false; }
    });
  }

  // ── Bouquet form ──

  openAddForm(): void {
    this.editingBouquet = null;
    this.bouquetForm = { name: '', description: '', price: null, imageUrl: '', available: true };
    this.showBouquetForm = true;
    this.saveSuccess = false;
    this.saveError = '';
  }

  openEditForm(b: Bouquet): void {
    this.editingBouquet = b;
    this.bouquetForm = {
      name: b.name,
      description: b.description || '',
      price: b.price,
      imageUrl: b.imageUrl || '',
      available: b.available
    };
    this.showBouquetForm = true;
    this.saveSuccess = false;
    this.saveError = '';
  }

  cancelForm(): void {
    this.showBouquetForm = false;
    this.editingBouquet = null;
  }

  onSaveBouquet(): void {
    if (!this.bouquetForm.name || !this.bouquetForm.price) return;
    this.saving = true;
    this.saveSuccess = false;
    this.saveError = '';

    const payload: Partial<Bouquet> = {
      name: this.bouquetForm.name,
      description: this.bouquetForm.description,
      price: this.bouquetForm.price,
      imageUrl: this.bouquetForm.imageUrl,
      available: this.bouquetForm.available
    };

    const request$ = this.editingBouquet
      ? this.bouquetService.updateBouquet(this.editingBouquet.id, payload)
      : this.bouquetService.createBouquet(payload);

    request$.subscribe({
      next: () => {
        this.saving = false;
        this.saveSuccess = true;
        this.showBouquetForm = false;
        this.editingBouquet = null;
        this.loadBouquets();
      },
      error: (err) => {
        this.saving = false;
        this.saveError = err.error?.error || 'Failed to save bouquet. Please try again.';
      }
    });
  }

  deleteBouquet(b: Bouquet): void {
    if (!confirm(`Delete "${b.name}"? This cannot be undone.`)) return;
    this.bouquetService.deleteBouquet(b.id).subscribe({
      next: () => this.loadBouquets(),
      error: (err) => alert(err.error?.error || 'Failed to delete bouquet.')
    });
  }

  updateStatus(orderId: number, status: string): void {
    this.orderService.updateStatus(orderId, status).subscribe({
      next: (updated) => {
        const idx = this.orders.findIndex(o => o.id === orderId);
        if (idx !== -1) this.orders[idx] = updated;
      }
    });
  }

  /** Returns the list of statuses the admin can transition this order to */
  getAvailableStatuses(order: Order): { value: string; label: string }[] {
    switch (order.status) {
      case 'PROCESSING':
        return [
          { value: 'PROCESSING', label: 'Processing' },
          { value: 'SHIPPED',    label: 'Shipped' },
          { value: 'CANCELLED',  label: 'Cancelled' }
        ];
      case 'SHIPPED':
        return [
          { value: 'SHIPPED',    label: 'Shipped' },
          { value: 'DELIVERED',  label: 'Delivered' },
          { value: 'CANCELLED',  label: 'Cancelled' }
        ];
      case 'DELIVERED':
        return [{ value: 'DELIVERED', label: 'Delivered' }];
      case 'CANCELLED':
        return [{ value: 'CANCELLED', label: 'Cancelled' }];
      default:
        return [{ value: order.status, label: order.status }];
    }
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
