import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { BouquetService } from '../../services/bouquet.service';
import { Bouquet } from '../../models/bouquet.model';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css'
})
export class ProductsComponent implements OnInit {
  allBouquets: Bouquet[] = [];
  filteredBouquets: Bouquet[] = [];
  loading = true;
  error = false;
  searchTerm = '';

  constructor(private bouquetService: BouquetService) {}

  ngOnInit(): void {
    this.bouquetService.getAllBouquets().subscribe({
      next: (data) => {
        this.allBouquets = data;
        this.filteredBouquets = data;
        this.loading = false;
      },
      error: () => {
        this.error = true;
        this.loading = false;
      }
    });
  }

  // Filter bouquets in real-time as user types in the search box
  onSearch(): void {
    const term = this.searchTerm.toLowerCase().trim();
    this.filteredBouquets = term
      ? this.allBouquets.filter(b =>
          b.name.toLowerCase().includes(term) ||
          b.description.toLowerCase().includes(term)
        )
      : this.allBouquets;
  }
}
