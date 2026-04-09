import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { BouquetService } from '../../services/bouquet.service';
import { Bouquet } from '../../models/bouquet.model';
import { CartService } from '../../services/cart.service';
import { QuantityStepperComponent } from '../quantity-stepper/quantity-stepper.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, QuantityStepperComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit {
  featuredBouquets: Bouquet[] = [];
  heroBouquet: Bouquet | null = null;
  loading = true;

  constructor(
    private bouquetService: BouquetService,
    private cartService: CartService
  ) {}

  ngOnInit(): void {
    this.cartService.ensureLoaded();
    this.bouquetService.getAllBouquets().subscribe({
      next: (data) => {
        this.heroBouquet = data.length > 0 ? data[0] : null;
        this.featuredBouquets = data.slice(0, 3);
        this.loading = false;
      },
      error: () => { this.loading = false; }
    });
  }
}
