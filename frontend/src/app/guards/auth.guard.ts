import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

/**
 * authGuard — protects the Admin Dashboard route.
 * 
 * If the admin is NOT logged in, redirect them to the login page.
 * If they ARE logged in, allow access to the dashboard.
 * 
 * This is a "functional guard" (Angular 17's modern approach).
 */
export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isLoggedIn()) {
    // ✅ Logged in — allow access
    return true;
  }

  // ❌ Not logged in — redirect to admin login page
  router.navigate(['/admin']);
  return false;
};
