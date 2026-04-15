import { Component, inject } from '@angular/core';
import { CartService } from '../../services/cart.service';
import { FavoritesService } from '../../services/favorites.service'; // IMPORTA
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {
  // Conectamos el Navbar con el "Cerabro" (Servicio)
  public cart = inject(CartService);
  //constructor(public cartService: CartService) { }
  public favorites = inject(FavoritesService);

  onSearch(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.cart.searchTerm.set(value); // Le avisamos al servicio qué estamos buscando
  }
}
