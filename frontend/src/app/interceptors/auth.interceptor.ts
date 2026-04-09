import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';

/**
 * authInterceptor — automatically adds the admin token to outgoing HTTP requests.
 * 
 * HOW IT WORKS:
 * Every time Angular makes an HTTP request, this interceptor runs first.
 * If there's an admin token stored, it clones the request and adds:
 *   Authorization: Bearer <token>
 * 
 * This is how the backend knows the request comes from an authenticated admin.
 */
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const token = authService.getToken();

  // If we have a token, attach it to the request
  if (token) {
    const authenticatedRequest = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
    // Pass the modified request along
    return next(authenticatedRequest);
  }

  // No token — send the request as-is (for public endpoints)
  return next(req);
};
