import { Component, inject, signal } from '@angular/core';
import { PaasService } from '../services/paas.service';
import { Loading } from '../shared/loading';
import { ProductCard } from './product-card';

/** Product catalog: allows to explore the existing products and launch them. */
@Component({
  selector: 'app-products',
  imports: [Loading, ProductCard],
  template: `
    <h1 class="page-header">Product Catalog</h1>

    @if (loading()) {
      <app-loading />
    } @else if (error()) {
      <div class="alert alert-danger" role="alert">{{ error() }}</div>
    } @else {
      <div class="row g-4">
        @for (product of products(); track product) {
          <app-product-card class="col-xl-4 col-md-6" [name]="product" />
        }
      </div>
    }
  `,
})
export class Products {
  protected readonly products = signal<string[]>([]);
  protected readonly loading = signal(true);
  protected readonly error = signal('');

  constructor() {
    inject(PaasService)
      .listProducts()
      .subscribe({
        next: (data) => {
          this.products.set(data.products);
          this.loading.set(false);
        },
        error: () => {
          this.error.set('Failed to retrieve the list of products from the PaaS service');
          this.loading.set(false);
        },
      });
  }
}
