import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { AppProductCardComponent } from 'src/app/components/product-card/product-card.component';
import { Product } from 'src/app/models/product.model';
import { ProductService } from 'src/app/services/product.service';

@Component({
  selector: 'app-starter',
  imports: [AppProductCardComponent],
  templateUrl: './starter.component.html',
})
export class StarterComponent {
  private readonly productService = inject(ProductService);

  readonly products = toSignal(this.productService.getProducts(), { initialValue: [] as Product[] });

  onAddToCart(product: Product): void {
    // TODO: conectar con el carrito cuando exista.
    console.log('Agregar al carrito:', product);
  }
}
