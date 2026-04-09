import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { BouquetService } from '../../services/bouquet.service';
import { OrderService } from '../../services/order.service';
import { Bouquet } from '../../models/bouquet.model';

@Component({
  selector: 'app-order-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './order-form.component.html',
  styleUrl: './order-form.component.css'
})
export class OrderFormComponent implements OnInit {
  bouquet: Bouquet | null = null;
  loading = true;
  submitting = false;
  submitted = false;
  error = '';

  // Form fields bound to inputs via [(ngModel)]
  form = {
    customerName: '',
    phone: '',
    address: '',
    quantity: 1
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private bouquetService: BouquetService,
    private orderService: OrderService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.bouquetService.getBouquetById(id).subscribe({
      next: (data) => { this.bouquet = data; this.loading = false; },
      error: () => { this.loading = false; this.error = 'Could not load bouquet details.'; }
    });
  }

  get totalPrice(): number {
    return this.bouquet ? this.bouquet.price * this.form.quantity : 0;
  }

  onSubmit(): void {
    if (!this.bouquet) return;
    this.submitting = true;
    this.error = '';

    this.orderService.placeOrder({
      customerName: this.form.customerName,
      phone: this.form.phone,
      address: this.form.address,
      bouquetId: this.bouquet.id,
      quantity: this.form.quantity
    }).subscribe({
      next: () => {
        this.submitting = false;
        this.submitted = true; // Show success message
      },
      error: (err) => {
        this.submitting = false;
        this.error = err.error?.error || 'Order failed. Please try again.';
      }
    });
  }
}
