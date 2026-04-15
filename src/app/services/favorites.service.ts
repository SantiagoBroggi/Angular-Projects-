// src/app/services/favorites.service.ts
import { Injectable, signal, computed, effect } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class FavoritesService {

  // 1. LA MEMORIA: Solo guardamos los IDs de los productos favoritos
  private favoriteIds = signal<number[]>(this.loadFromStorage());

  // 2. EL CONTEO AUTOMÁTICO
  count = computed(() => this.favoriteIds().length);

  constructor() {
    // VIGILANTE: Guarda en memoria cada vez que cambia
    effect(() => {
      if (typeof window !== 'undefined' && window.localStorage) {
        localStorage.setItem('misFavoritos', JSON.stringify(this.favoriteIds()));
      }
    });
  }

  // 3. LAS ORDENES

  // La función mágica que agrega si no está y quita si ya estaba
  toggleFavorite(productId: number) {
    this.favoriteIds.update(ids => {
      if (ids.includes(productId)) {
        // Ya es favorito, lo quitamos
        return ids.filter(id => id !== productId);
      } else {
        // No es favorito, lo agregamos
        return [...ids, productId];
      }
    });
  }

  // Una pregunta rápida: ¿Este ID es favorito?
  isFavorite(productId: number): boolean {
    return this.favoriteIds().includes(productId);
  }

  // Una orden especial para la página de favoritos: dame la lista de IDs
  getFavoriteIds() {
    return this.favoriteIds();
  }

  // Función auxiliar para leer la memoria al inicio
  private loadFromStorage(): number[] {
    if (typeof window !== 'undefined' && window.localStorage) {
      const saved = localStorage.getItem('misFavoritos');
      return saved ? JSON.parse(saved) : [];
    }
    return [];
  }
}