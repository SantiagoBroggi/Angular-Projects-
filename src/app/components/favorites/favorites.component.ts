// src/app/components/favorites/favorites.component.ts
import { Component, inject, computed } from '@angular/core';
import { FavoritesService } from '../../services/favorites.service';
import { CartService } from '../../services/cart.service';
import { RouterLink } from '@angular/router';
// Importamos el catálogo gigante que vive en product-list

//import { ProductListComponent } from '../product-list/product-list.component'; 

import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-favorites',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './favorites.component.html',
  styleUrl: './favorites.component.css'
})
export class FavoritesComponent {
  public favorites = inject(FavoritesService);
  public cart = inject(CartService);

  // Necesitamos una referencia al catálogo principal
  //private productList = new ProductListComponent(); 

  private productService = inject(ProductService); // Inyecta el servicio de productos

  // FÓRMULA MÁGICA: Cruza los IDs favoritos con los productos reales
  favoriteProducts = computed(() => {
    const favIds = this.favorites.getFavoriteIds();
    // Filtramos todo el catálogo para quedarnos solo con los que están en la lista de favoritos
    return this.productService.products.filter(p => favIds.includes(p.id));
  });
}