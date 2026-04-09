import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

/**
 * AuthService — manages admin authentication.
 * 
 * How it works:
 * 1. Admin enters username + password on the login page
 * 2. We send them to the backend, which returns a token if correct
 * 3. We store the token in localStorage (persists across browser refreshes)
 * 4. The auth interceptor reads the token and adds it to every API request
 * 5. On logout, we remove the token
 */
@Injectable({ providedIn: 'root' })
export class AuthService {

  private apiUrl = 'http://localhost:8080/api/auth';

  // Admin Token
  private TOKEN_KEY = 'bouquet_admin_token';
  
  // Customer details
  private CUSTOMER_USERID = 'customer_userId';
  private CUSTOMER_NAME = 'customer_name';
  private USER_ROLE = 'user_role';

  constructor(private http: HttpClient) {}

  /**
   * Sends login credentials to the backend.
   * If correct, saves the returned token to localStorage.
   */
  login(usernameOrEmail: string, password: string): Observable<any> {
    // We send 'email' here, backend reads as 'email' or 'username' depending on Admin vs Customer
    return this.http.post<any>(`${this.apiUrl}/login`, { email: usernameOrEmail, username: usernameOrEmail, password })
      .pipe(
        tap(response => {
          if (response.role === 'admin') {
            localStorage.setItem(this.TOKEN_KEY, response.token);
            localStorage.setItem(this.USER_ROLE, 'admin');
          } else if (response.role === 'customer') {
            localStorage.setItem(this.CUSTOMER_USERID, response.userId);
            localStorage.setItem(this.CUSTOMER_NAME, response.name);
            localStorage.setItem(this.USER_ROLE, 'customer');
          }
        })
      );
  }

  /**
   * Sends signup details to the backend.
   */
  signup(data: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/signup`, data);
  }

  /**
   * Removes the token — effectively logs out the admin.
   */
  logout(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.CUSTOMER_USERID);
    localStorage.removeItem(this.CUSTOMER_NAME);
    localStorage.removeItem(this.USER_ROLE);
  }

  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  // Customer helpers
  isCustomerLoggedIn(): boolean {
    return localStorage.getItem(this.USER_ROLE) === 'customer';
  }

  getCustomerUserId(): number | null {
    const id = localStorage.getItem(this.CUSTOMER_USERID);
    return id ? Number(id) : null;
  }

  getCustomerName(): string | null {
    return localStorage.getItem(this.CUSTOMER_NAME);
  }
}
