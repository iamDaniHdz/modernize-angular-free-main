import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Product } from '../models/product.model';

/**
 * Fuente de productos. Por ahora devuelve datos de ejemplo;
 * cuando exista la API, reemplazar `of(...)` por una llamada con HttpClient.
 */
@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly mockProducts: Product[] = [
    { id: 1, name: 'Audífonos inalámbricos', category: 'Audio', imageUrl: '/assets/images/products/product-1.jpg', price: 285, oldPrice: 375, rating: 4.5, stock: 12 },
    { id: 2, name: 'Laptop ultradelgada', category: 'Computación', imageUrl: '/assets/images/products/product-2.jpg', price: 1299, oldPrice: 1499, rating: 5, stock: 4 },
    { id: 3, name: 'Vestido rojo', category: 'Ropa', imageUrl: '/assets/images/products/product-3.jpg', price: 89, rating: 4, stock: 25 },
    { id: 4, name: 'Oso de peluche', category: 'Juguetes', imageUrl: '/assets/images/products/product-4.jpg', price: 35, oldPrice: 45, rating: 3.5, stock: 0 },
    { id: 5, name: 'Audífonos de estudio', category: 'Audio', imageUrl: '/assets/images/products/product-1.jpg', price: 420, rating: 4.5, stock: 7 },
    { id: 6, name: 'Laptop para diseño', category: 'Computación', imageUrl: '/assets/images/products/product-2.jpg', price: 1850, oldPrice: 1990, rating: 4, stock: 2 },
    { id: 7, name: 'Vestido de noche', category: 'Ropa', imageUrl: '/assets/images/products/product-3.jpg', price: 129, oldPrice: 160, rating: 5, stock: 9 },
    { id: 8, name: 'Peluche gigante', category: 'Juguetes', imageUrl: '/assets/images/products/product-4.jpg', price: 60, rating: 4, stock: 15 },
  ];

  getProducts(): Observable<Product[]> {
    return of(this.mockProducts);
  }
}
