import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { OrderService } from '../../services/order.service';
import { Order } from '../../models/order.model';

@Component({
  selector: 'app-order-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './order-detail.component.html',
  styleUrl: './order-detail.component.css'
})
export class OrderDetailComponent implements OnInit {
  order: Order | null = null;
  loading = true;
  error = '';
  cancelling = false;
  cancelSuccess = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private orderService: OrderService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (!id) {
      this.router.navigate(['/profile']);
      return;
    }
    this.loadOrder(id);
  }

  loadOrder(id: number): void {
    this.orderService.getOrderById(id).subscribe({
      next: (order) => { this.order = order; this.loading = false; },
      error: () => { this.error = 'Order not found.'; this.loading = false; }
    });
  }

  getOrderTotal(): number {
    if (!this.order?.orderItems) return 0;
    return this.order.orderItems.reduce((sum, item) =>
      sum + (item.bouquet ? item.bouquet.price : 0) * item.quantity, 0);
  }

  canCancel(): boolean {
    return !!this.order && this.order.status === 'PROCESSING';
  }

  cancelOrder(): void {
    if (!this.order) return;
    this.cancelling = true;
    this.error = '';

    this.orderService.cancelOrder(this.order.id).subscribe({
      next: (updated) => {
        this.order = updated;
        this.cancelling = false;
        this.cancelSuccess = true;
      },
      error: (err) => {
        this.cancelling = false;
        this.error = err.error?.error || 'Failed to cancel order.';
      }
    });
  }

  formatDate(dateStr: string): string {
    if (!dateStr) return '';
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-US', {
      year: 'numeric', month: 'long', day: 'numeric',
      hour: '2-digit', minute: '2-digit'
    });
  }
}
