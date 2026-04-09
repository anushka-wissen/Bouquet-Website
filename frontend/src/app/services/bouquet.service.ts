import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Bouquet } from '../models/bouquet.model';

/**
 * BouquetService — handles all HTTP calls related to bouquets.
 * 
 * @Injectable means Angular can inject this service anywhere it's needed.
 * providedIn: 'root' means there's one shared instance across the whole app.
 */
@Injectable({ providedIn: 'root' })
export class BouquetService {

  // The base URL of our Spring Boot backend
  private apiUrl = 'http://localhost:8080/api/bouquets';

  constructor(private http: HttpClient) {}

  /**
   * GET /api/bouquets — fetches all available bouquets
   * Used on: Products page, Home page
   */
  getAllBouquets(): Observable<Bouquet[]> {
    return this.http.get<Bouquet[]>(this.apiUrl);
  }

  /**
   * GET /api/bouquets/:id — fetches one bouquet by ID
   * Used on: Product Detail page, Order Form page
   */
  getBouquetById(id: number): Observable<Bouquet> {
    return this.http.get<Bouquet>(`${this.apiUrl}/${id}`);
  }

  /**
   * POST /api/bouquets — creates a new bouquet (admin only)
   * The auth interceptor automatically adds the admin token header.
   */
  createBouquet(bouquet: Partial<Bouquet>): Observable<Bouquet> {
    return this.http.post<Bouquet>(this.apiUrl, bouquet);
  }

  /**
   * GET /api/bouquets/all — fetches ALL bouquets including unavailable (admin only)
   */
  getAllBouquetsAdmin(): Observable<Bouquet[]> {
    return this.http.get<Bouquet[]>(`${this.apiUrl}/all`);
  }

  /**
   * PUT /api/bouquets/:id — updates an existing bouquet (admin only)
   */
  updateBouquet(id: number, bouquet: Partial<Bouquet>): Observable<Bouquet> {
    return this.http.put<Bouquet>(`${this.apiUrl}/${id}`, bouquet);
  }

  /**
   * DELETE /api/bouquets/:id — removes a bouquet (admin only)
   */
  deleteBouquet(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
