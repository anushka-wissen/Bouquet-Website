import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { BouquetService } from '../../services/bouquet.service';
import { Bouquet } from '../../models/bouquet.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit {
  featuredBouquets: Bouquet[] = [];
  loading = true;

  constructor(private bouquetService: BouquetService) {}

  ngOnInit(): void {
    // Fetch bouquets and take first 3 as "featured"
    this.bouquetService.getAllBouquets().subscribe({
      next: (data) => {
        this.featuredBouquets = data.slice(0, 3);
        this.loading = false;
      },
      error: () => { this.loading = false; }
    });
  }
}
