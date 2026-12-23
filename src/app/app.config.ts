import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withHashLocation, withViewTransitions } from '@angular/router';
import { routes } from './app.routes';
import { provideSupabaseRepositories } from './core/data/supabase/supabase.repositories';
import { applyRouteMotion } from './shared/utils/route-motion';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      routes,
      withHashLocation(),
      withViewTransitions({
        skipInitialTransition: true,
        onViewTransitionCreated: ({ from, to }) => applyRouteMotion(from, to),
      }),
    ),
    provideSupabaseRepositories(),
  ],
};
