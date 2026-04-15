import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from './components/navbar/navbar.component';
import { CartService } from './services/cart.service'; 

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule, NavbarComponent],  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'mi-tienda';
  public cart = inject(CartService);
}
