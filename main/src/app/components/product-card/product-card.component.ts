import { Component, computed, input, output } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatTooltipModule } from '@angular/material/tooltip';
import { TablerIconsModule } from 'angular-tabler-icons';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-product-card',
  imports: [MatCardModule, MatButtonModule, MatTooltipModule, TablerIconsModule, CurrencyPipe],
  templateUrl: './product-card.component.html',
})
export class AppProductCardComponent {
  readonly product = input.required<Product>();
  readonly addToCart = output<Product>();

  readonly hasDiscount = computed(() => {
    const p = this.product();
    return p.oldPrice !== undefined && p.oldPrice > p.price;
  });

  readonly discountPercent = computed(() => {
    const p = this.product();
    return this.hasDiscount() ? Math.round((1 - p.price / p.oldPrice!) * 100) : 0;
  });

  readonly inStock = computed(() => this.product().stock > 0);

  /** 'full' | 'half' | 'empty' para cada una de las 5 estrellas. */
  readonly stars = computed(() =>
    Array.from({ length: 5 }, (_, i) => {
      const r = this.product().rating;
      return r >= i + 1 ? 'full' : r >= i + 0.5 ? 'half' : 'empty';
    }),
  );
}
