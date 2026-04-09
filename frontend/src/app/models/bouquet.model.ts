/**
 * Bouquet model — matches the Bouquet entity from the Spring Boot backend.
 * TypeScript interface defines the shape of bouquet data we receive from the API.
 */
export interface Bouquet {
  id: number;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  available: boolean;
}
