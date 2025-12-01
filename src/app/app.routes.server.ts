// src/app/app.routes.server.ts
import { Routes } from '@angular/router';
import { ServerRoute, RenderMode } from '@angular/ssr';

// Import your existing client routes configuration
import { routes } from './app.routes'; 

export const serverRoutes: ServerRoute[] = [
  // This tells the SSR builder how to handle the dynamic route during the build:
  {
    path: 'details/:name',
    renderMode: RenderMode.Prerender, // Or RenderMode.Server if you prefer SSR over SSG
    getPrerenderParams: async () => {
      // In a real app, you would fetch this list from your API/database
      // (e.g., fetch('pokeapi.co').then(res => res.json()))
      // For this example, we manually list a few popular ones:
      const pokemonNames = ['pikachu', 'charizard', 'squirtle'];
      
      // Return an array of objects matching the route parameter name (:name)
      return pokemonNames.map(name => ({ name }));
    },
  },
  // This wildcard route applies the default prerender behavior to all other static routes defined in `routes.ts`
  {
    path: '**',
    renderMode: RenderMode.Prerender,
  },
];

// In a real application with a separate server config, you would configure provideServerRendering 
// in app.config.server.ts to use these serverRoutes with withRoutes(serverRoutes).
