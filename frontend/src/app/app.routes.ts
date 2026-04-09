import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';

/**
 * app.routes.ts — defines all the URL paths for the application.
 * 
 * loadComponent uses "lazy loading" — Angular only downloads the code
 * for a page when the user actually navigates to it. This makes the
 * initial load much faster.
 */
export const routes: Routes = [
  {
    // Homepage: http://localhost:4200/
    path: '',
    loadComponent: () =>
      import('./components/home/home.component').then(m => m.HomeComponent),
    title: 'WafflesKnit | Handcrafted Crochet Bouquets'
  },
  {
    // Product listing: http://localhost:4200/products
    path: 'products',
    loadComponent: () =>
      import('./components/products/products.component').then(m => m.ProductsComponent),
    title: 'Shop Bouquets | WafflesKnit'
  },
  {
    // Product detail: http://localhost:4200/products/1
    path: 'products/:id',
    loadComponent: () =>
      import('./components/product-detail/product-detail.component').then(m => m.ProductDetailComponent),
    title: 'Bouquet Details | WafflesKnit'
  },
  {
    // Order form: http://localhost:4200/order/1
    path: 'order/:id',
    loadComponent: () =>
      import('./components/order-form/order-form.component').then(m => m.OrderFormComponent),
    title: 'Place Order | WafflesKnit'
  },
  {
    // Customer and Admin login: http://localhost:4200/login
    path: 'login',
    loadComponent: () =>
      import('./components/login/login.component').then(m => m.LoginComponent),
    title: 'Login | WafflesKnit'
  },
  {
    // Customer signup: http://localhost:4200/signup
    path: 'signup',
    loadComponent: () =>
      import('./components/signup/signup.component').then(m => m.SignupComponent),
    title: 'Sign Up | WafflesKnit'
  },
  {
    // Customer cart: http://localhost:4200/cart
    path: 'cart',
    loadComponent: () =>
      import('./components/cart/cart.component').then(m => m.CartComponent),
    title: 'Your Cart | WafflesKnit'
  },
  {
    // Checkout: http://localhost:4200/checkout
    path: 'checkout',
    loadComponent: () =>
      import('./components/checkout/checkout.component').then(m => m.CheckoutComponent),
    title: 'Checkout | WafflesKnit'
  },
  {
    // Customer profile: http://localhost:4200/profile
    path: 'profile',
    loadComponent: () =>
      import('./components/profile/profile.component').then(m => m.ProfileComponent),
    title: 'My Profile | WafflesKnit'
  },
  {
    // Order detail: http://localhost:4200/orders/1
    path: 'orders/:id',
    loadComponent: () =>
      import('./components/order-detail/order-detail.component').then(m => m.OrderDetailComponent),
    title: 'Order Details | WafflesKnit'
  },
  {
    // Admin dashboard: http://localhost:4200/admin/dashboard
    // canActivate with authGuard prevents access if not logged in
    path: 'admin/dashboard',
    loadComponent: () =>
      import('./components/admin-dashboard/admin-dashboard.component').then(m => m.AdminDashboardComponent),
    canActivate: [authGuard],
    title: 'Admin Dashboard | WafflesKnit'
  },
  {
    // About Us: http://localhost:4200/about
    path: 'about',
    loadComponent: () =>
      import('./components/about/about.component').then(m => m.AboutComponent),
    title: 'About Us | WafflesKnit'
  },
  {
    // Contact Us: http://localhost:4200/contact
    path: 'contact',
    loadComponent: () =>
      import('./components/contact/contact.component').then(m => m.ContactComponent),
    title: 'Contact Us | WafflesKnit'
  },
  {
    // Catch-all: redirect unknown URLs to homepage
    path: '**',
    redirectTo: ''
  }
];
