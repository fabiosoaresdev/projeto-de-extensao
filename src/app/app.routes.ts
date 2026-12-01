import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
    title: 'Feira Agroecológica UNEB Campus V | DCH V – Santo Antônio de Jesus'
  },
  {
    path: 'catalogo',
    loadComponent: () =>
      import('./pages/catalog-page/catalog-page.component').then(m => m.CatalogPageComponent),
    title: 'Catálogo Oficial | Feira Agroecológica UNEB Campus V'
  },
  {
    path: '**',
    redirectTo: ''
  }
];
