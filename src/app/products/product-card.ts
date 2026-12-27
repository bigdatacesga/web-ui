import { Component, inject, input, signal } from '@angular/core';
import { toObservable } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { forkJoin, of, switchMap } from 'rxjs';
import { Notifier } from '../core/notifier.service';
import { Product, ProductOptions } from '../models';
import { PaasService } from '../services/paas.service';
import { Launcher } from './launcher';

/** Card that displays a Big Data product and lets the user launch one of its versions. */
@Component({
  selector: 'app-product-card',
  imports: [FormsModule, Launcher],
  templateUrl: './product-card.html',
})
export class ProductCard {
  private readonly paas = inject(PaasService);
  private readonly notifier = inject(Notifier);

  readonly name = input.required<string>();

  protected readonly versions = signal<Product[]>([]);
  protected readonly selected = signal<Product | undefined>(undefined);
  /** Set while the launch dialog of the selected version is open. */
  protected readonly options = signal<ProductOptions | undefined>(undefined);

  constructor() {
    toObservable(this.name)
      .pipe(
        switchMap((name) =>
          this.paas
            .showServiceVersions(name)
            .pipe(
              switchMap(({ versions }) =>
                versions.length
                  ? forkJoin(versions.map((version) => this.paas.showService(name, version)))
                  : of([]),
              ),
            ),
        ),
      )
      .subscribe({
        next: (versions) => {
          this.versions.set(versions);
          // TODO: Select the highest version instead of the first one
          this.selected.set(versions[0]);
        },
        error: () => this.notifier.error(`Could not get the details of product ${this.name()}`),
      });
  }

  protected launch(product: Product): void {
    this.paas.getProductOptions(product.name, product.version).subscribe({
      next: (options) => this.options.set(options),
      error: () => this.notifier.error('Could not get the product options'),
    });
  }
}
