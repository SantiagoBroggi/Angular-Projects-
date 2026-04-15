import { Component, inject, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../../services/cart.service';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { Product } from '../../../models/product.model';
import { FavoritesService } from '../../services/favorites.service';
import { ProductService } from '../../services/product.service';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, SidebarComponent, RouterLink],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css'
})

export class ProductListComponent {

  // 2. Inyectamos los servicios (Orden correcto)
  public cart = inject(CartService); // INYECTAMOS EL SERVICIO DEL CARRITO
  public favorites = inject(FavoritesService); // NUEVO INYECTABLE PARA FAVORITOS
  private productService = inject(ProductService); // OBTENEMOS LOS PRODUCTOS DESDE EL SERVICIO
  
  // 3. CONECTAMOS LA LISTA DE PRODUCTOS CON EL SERVICIO
  products = this.productService.products;

  // Esta lista se actualiza SOLA cuando el usuario escribe y cuando cambia la categoría.
  filteredProducts = computed(() => {
    const term = this.cart.searchTerm().toLowerCase();
    const currentCategory = this.cart.selectedCategory();

    return this.products.filter(p => {
      // 1. ¿Coincide con lo que escribimos en el buscador superior?
      const matchesSearch = p.title.toLowerCase().includes(term) || p.category.toLowerCase().includes(term);
      // 2. ¿Coincide con la categoría del menú lateral?
      const matchesCategory = currentCategory === 'All' || p.category === currentCategory;
      // Solo mostramos el producto si cumple AMBAS condiciones
      return matchesSearch && matchesCategory;
    });
  });

}
