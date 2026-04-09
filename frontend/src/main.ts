import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { appConfig } from './app/app.config';

/**
 * main.ts — the very first JavaScript file that runs.
 * It bootstraps (starts) the Angular application using AppComponent
 * as the root component, with providers defined in appConfig.
 */
bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error('Error starting application:', err));
