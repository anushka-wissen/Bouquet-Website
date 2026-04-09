import { Component } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar.component';
import { CommonModule } from '@angular/common';

/**
 * AppComponent — the root component of the entire application.
 * Every page is rendered inside the <router-outlet> tag below.
 * The navbar appears on every page.
 */
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent, CommonModule],
  template: `
    <!-- Navbar appears on every page except admin -->
    <app-navbar *ngIf="!isAdminRoute()"></app-navbar>

    <!-- The current page component renders here based on the URL -->
    <main>
      <router-outlet></router-outlet>
    </main>

    <!-- Footer (hidden on admin) -->
    <footer class="footer" *ngIf="!isAdminRoute()">
      <div class="container">
        <div class="footer-content">
          <div class="footer-brand">
            <span class="footer-logo">🧶 WafflesKnit</span>
            <p>Handcrafted crochet bouquets made with love.</p>
          </div>
        </div>
        <p class="footer-copy">© 2026 WafflesKnit. All rights reserved.</p>
      </div>
    </footer>
  `,
  styles: [`
    main {
      min-height: calc(100vh - 70px - 160px);
    }
    .footer {
      background: #2C2824;
      color: #B0A09A;
      padding: 2.5rem 0 1.5rem;
      margin-top: 4rem;
    }
    .footer-content {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 2rem;
      margin-bottom: 2rem;
      flex-wrap: wrap;
    }
    .footer-logo {
      font-family: 'Playfair Display', serif;
      font-size: 1.4rem;
      color: #F5C6D0;
      display: block;
      margin-bottom: 0.5rem;
    }
    .footer-brand p {
      color: #7A6A62;
      font-size: 0.875rem;
    }
    .footer-links {
      display: flex;
      gap: 1.5rem;
      align-items: center;
    }
    .footer-links a {
      color: #B0A09A;
      font-size: 0.9rem;
      transition: color 0.2s;
    }
    .footer-links a:hover { color: #F5C6D0; }
    .footer-copy {
      border-top: 1px solid #3C3430;
      padding-top: 1.5rem;
      font-size: 0.8rem;
      color: #5A4F4A;
      text-align: center;
    }
  `]
})
export class AppComponent {
  constructor(private router: Router) {}

  isAdminRoute(): boolean {
    return this.router.url.startsWith('/admin');
  }
}
