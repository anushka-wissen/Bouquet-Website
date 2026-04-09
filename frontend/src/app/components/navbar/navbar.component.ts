import { Component, HostListener } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';

/**
 * NavbarComponent — the top navigation bar shown on every page.
 * It scrolls with the page and adds a solid background after scrolling down.
 */
@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {
  // Track whether user has scrolled down (to change navbar style)
  isScrolled = false;
  // Track whether mobile menu is open
  menuOpen = false;

  constructor(
    public authService: AuthService,
    private router: Router
  ) {}

  // This runs whenever the user scrolls the page
  @HostListener('window:scroll')
  onScroll() {
    this.isScrolled = window.scrollY > 50;
  }

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }

  closeMenu() {
    this.menuOpen = false;
  }

  logoutCustomer(): void {
    this.authService.logout();
    this.closeMenu();
    this.router.navigate(['/']);
  }
}
