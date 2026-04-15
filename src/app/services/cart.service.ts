import { Injectable, signal, computed } from '@angular/core';

// Primero, definimos qué datos tiene un "Producto" (el molde del juguete)
export interface Product {
  id: number;
  title: string;
  price: number;
  image: string;
  category: string;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {

  searchTerm = signal<string>('');
  toastMessage = signal<string | null>(null);
  selectedCategory = signal<string>('All');

  // 1. Aquí guardamos la lista de productos del carrito. 
  // Usamos 'signal' porque es como una alarma: cuando cambia, avisa a toda la app.
  private cartItems = signal<Product[]>([]);

  // 2. Estos son "lectores" que siempre saben la verdad:
  // 'items' nos da la lista, 'count' nos dice cuántos hay.
  items = computed(() => this.cartItems());
  count = computed(() => this.cartItems().length);

  // Suma el precio de cada producto en el carrito
  totalPrice = computed(() => {
    return this.cartItems().reduce((total, item) => total + item.price, 0);
  });

  // 3. Esta es la acción de "Meter al carrito"
  addToCart(product: Product) {
    // Tomamos lo que había antes y le sumamos el nuevo producto
    this.cartItems.update(prevItems => [...prevItems, product]);
    this.showToast(`¡${product.title} agregado!`); // <--- LÍNEA NUEVA
  }

  // 4. Esta orden saca un producto del carrito usando su ID
  removeFromCart(productId: number) {
    this.cartItems.update(prevItems => prevItems.filter(item => item.id !== productId));
  }

  // 5. Esta función muestra un mensaje temporal (como un "toast")
  showToast(message: string) {
    this.toastMessage.set(message); // Muestra el mensaje

  // Un temporizador que borra el mensaje a los 3000 milisegundos (3 segundos)
  setTimeout(() => {
    this.toastMessage.set(null);
    }, 3000);
  }

  // 6. Esta función se llama cuando el usuario escribe en el buscador
  setCategory(category: string) {
    this.selectedCategory.set(category);
  }

}