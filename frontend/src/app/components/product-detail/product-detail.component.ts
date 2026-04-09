import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { BouquetService } from '../../services/bouquet.service';
import { Bouquet } from '../../models/bouquet.model';
import { CartService } from '../../services/cart.service';
import { AuthService } from '../../services/auth.service';
import { QuantityStepperComponent } from '../quantity-stepper/quantity-stepper.component';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, QuantityStepperComponent],
  templateUrl: './product-detail.component.html',
  styleUrl: './product-detail.component.css'
})
export class ProductDetailComponent implements OnInit {
  bouquet: Bouquet | null = null;
  loading = true;
  error = false;

  constructor(
    private route: ActivatedRoute,
    private bouquetService: BouquetService,
    public cartService: CartService,
    public authService: AuthService
  ) {}

  ngOnInit(): void {
    this.cartService.ensureLoaded();
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.bouquetService.getBouquetById(id).subscribe({
      next: (data) => {
        this.bouquet = data;
        this.loading = false;
      },
      error: () => {
        this.error = true;
        this.loading = false;
      }
    });
  }
}
