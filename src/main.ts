import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';
import { provideRouter } from '@angular/router';
import { appRoutes } from './app/app.routes';
import { HttpClientModule } from '@angular/common/http';
import { AuthGuard } from './app/guards/auth.guard';
import { importProvidersFrom } from '@angular/core';

bootstrapApplication(App, {
  providers: [
    provideRouter(appRoutes),
    HttpClientModule,
    importProvidersFrom(HttpClientModule),
    AuthGuard
  ]
}).catch(err => console.error(err));