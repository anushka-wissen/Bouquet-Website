import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideAnimations } from '@angular/platform-browser/animations';

import { routes } from './app.routes';
import { authInterceptor } from './interceptors/auth.interceptor';

/**
 * appConfig — registers all global services and providers for the app.
 * 
 * - provideRouter: sets up Angular Router with our defined routes
 * - provideHttpClient: enables HTTP calls to the backend API
 * - withInterceptors: attaches the auth interceptor to add the Bearer token
 * - provideAnimations: enables Angular animation support
 */
export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(withInterceptors([authInterceptor])),
    provideAnimations()
  ]
};
