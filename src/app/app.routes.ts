import { Routes } from '@angular/router';
import { ProductListComponent } from './components/product-list/product-list.component';
import { CartComponent } from './components/cart/cart.component';
import { FavoritesComponent } from './components/favorites/favorites.component';
import { ProductDetailComponent } from './components/product-detail/product-detail.component'; // Si decides implementarlo

export const routes: Routes = [
  { path: '', component: ProductListComponent }, // El canal por defecto (El catálogo)
  { path: 'cart', component: CartComponent }, // El canal del carrito
  { path: 'favorites', component: FavoritesComponent }, // El canal de favoritos
  { path: 'product/:id', component: ProductDetailComponent } // Canal para detalles de producto (opcional, si decides implementarlo)
];