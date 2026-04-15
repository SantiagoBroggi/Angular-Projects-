import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { Product } from '../../../models/product.model';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [],
  templateUrl: './product-detail.component.html',
  styleUrl: './product-detail.component.css'
})
export class ProductDetailComponent implements OnInit {
  // Inyectamos las herramientas necesarias
  private route = inject(ActivatedRoute); // Para leer la URL
  private productService = inject(ProductService);
  public cart = inject(CartService);

  // Aquí guardaremos el producto que encontremos
  public product: Product | undefined;

  // OnInit se ejecuta apenas la página carga
  ngOnInit() {
    // 1. Leemos el "id" de la URL (ej: /product/15 -> saca el "15")
    const idString = this.route.snapshot.paramMap.get('id');
    const productId = Number(idString);

    // 2. Buscamos el producto en el almacén
    this.product = this.productService.getProductById(productId);
  }
}