import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { BouquetService } from '../../services/bouquet.service';
import { Bouquet } from '../../models/bouquet.model';
import { CartService } from '../../services/cart.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './product-detail.component.html',
  styleUrl: './product-detail.component.css'
})
export class ProductDetailComponent implements OnInit {
  bouquet: Bouquet | null = null;
  loading = true;
  error = false;
  
  cartItem: any = null; // Holds the cart item if present
  adding = false;

  constructor(
    private route: ActivatedRoute,
    private bouquetService: BouquetService,
    private cartService: CartService,
    public authService: AuthService
  ) {}

  ngOnInit(): void {
    // Get the "id" parameter from the URL (e.g. /products/3 → id = 3)
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.bouquetService.getBouquetById(id).subscribe({
      next: (data) => {
        this.bouquet = data;
        this.checkCartStatus(id);
      },
      error: () => {
        this.error = true;
        this.loading = false;
      }
    });
  }

  checkCartStatus(bouquetId: number): void {
    if (this.authService.isCustomerLoggedIn()) {
      this.cartService.getCartItems().subscribe({
        next: (items) => {
          this.cartItem = items.find(item => item.bouquetId === bouquetId) || null;
          this.loading = false;
        },
        error: () => {
          this.loading = false;
        }
      });
    } else {
      this.loading = false;
    }
  }

  addToCart(): void {
    if (!this.bouquet) return;
    this.adding = true;
    this.cartService.addToCart(this.bouquet.id, 1).subscribe({
      next: () => {
        // Optimistically create the cart item locally
        this.cartItem = { bouquetId: this.bouquet!.id, quantity: 1 };
        this.adding = false;
      },
      error: () => {
        this.adding = false;
      }
    });
  }

  updateQuantity(delta: number): void {
    if (!this.cartItem) return;
    const newQty = this.cartItem.quantity + delta;
    if (newQty < 1) {
      // Remove from cart
      this.cartService.removeFromCart(this.cartItem.bouquetId).subscribe({
        next: () => this.cartItem = null
      });
      return;
    }

    this.cartItem.quantity = newQty;
    this.cartService.updateQuantity(this.cartItem.bouquetId, newQty).subscribe();
  }
}
