import { Routes } from '@angular/router';
import { PokemonList } from './pokemon-list/pokemon-list';
import { Notfound } from './notfound/notfound';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: PokemonList },
  {
    path: 'details/:name',
    loadComponent: () =>
      import('./details/details').then(c => c.Details),
    // ⚡ Client-only route, Angular prerenderer will ignore it
    data: { prerender: false } 
  },
  { path: '**', component: Notfound },
];
