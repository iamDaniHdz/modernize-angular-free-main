export interface Product {
  id: number;
  name: string;
  category: string;
  imageUrl: string;
  price: number;
  /** Precio anterior; si existe y es mayor que `price`, se muestra tachado. */
  oldPrice?: number;
  /** Calificación de 0 a 5. */
  rating: number;
  stock: number;
}
