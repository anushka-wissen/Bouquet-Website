import { Component, Input, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';
import { CartService } from '../../services/cart.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-quantity-stepper',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './quantity-stepper.component.html',
  styleUrl: './quantity-stepper.component.css'
})
export class QuantityStepperComponent implements OnInit, OnDestroy {
  @Input() bouquetId!: number;
  @Input() size: 'sm' | 'lg' = 'sm';

  quantity = 0;
  locked = false;
  private sub!: Subscription;

  constructor(
    private cartService: CartService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.sub = this.cartService.cartItems$.subscribe(items => {
      const item = items.find(i => i.bouquetId === this.bouquetId);
      this.quantity = item ? item.quantity : 0;
    });
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }

  onAddToCart(event: MouseEvent): void {
    event.stopPropagation();
    event.preventDefault();
    if (this.locked || !this.authService.isCustomerLoggedIn()) return;
    this.locked = true;
    this.cartService.addToCart(this.bouquetId, 1).subscribe({
      next: () => this.locked = false,
      error: () => this.locked = false
    });
  }

  onIncrement(event: MouseEvent): void {
    event.stopPropagation();
    event.preventDefault();
    if (this.locked) return;
    this.locked = true;
    const newQty = this.quantity + 1;
    this.cartService.updateQuantity(this.bouquetId, newQty).subscribe({
      next: () => this.locked = false,
      error: () => this.locked = false
    });
  }

  onDecrement(event: MouseEvent): void {
    event.stopPropagation();
    event.preventDefault();
    if (this.locked) return;
    const newQty = this.quantity - 1;
    if (newQty < 0) return;
    this.locked = true;
    const request$ = newQty === 0
      ? this.cartService.removeFromCart(this.bouquetId)
      : this.cartService.updateQuantity(this.bouquetId, newQty);
    request$.subscribe({
      next: () => this.locked = false,
      error: () => this.locked = false
    });
  }
}
