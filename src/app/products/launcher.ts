import { KeyValuePipe } from '@angular/common';
import { Component, OnInit, inject, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Notifier } from '../core/notifier.service';
import { OptionValues, Product, ProductOptions } from '../models';
import { PaasService } from '../services/paas.service';
import { Modal } from '../shared/modal';

/** Dialog to fill in the options of a product and launch a new cluster of it. */
@Component({
  selector: 'app-launcher',
  imports: [FormsModule, KeyValuePipe, Modal],
  templateUrl: './launcher.html',
})
export class Launcher implements OnInit {
  private readonly paas = inject(PaasService);
  private readonly notifier = inject(Notifier);
  private readonly router = inject(Router);

  readonly product = input.required<Product>();
  readonly options = input.required<ProductOptions>();
  readonly closed = output<void>();

  /** Values edited by the user, initialised with the defaults of the product. */
  protected required: OptionValues = {};
  protected optional: OptionValues = {};
  protected readonly submitting = signal(false);
  protected readonly error = signal('');

  ngOnInit(): void {
    this.required = { ...this.options().required };
    this.optional = { ...this.options().optional };
  }

  protected submit(): void {
    const { name, version } = this.product();
    this.submitting.set(true);
    // Optional values left empty are not sent, so the backend applies its defaults
    const optional = Object.fromEntries(
      Object.entries(this.optional).filter(([, value]) => value !== null && value !== ''),
    );
    this.paas.launchInstance({ ...this.required, ...optional }, name, version).subscribe({
      next: () => {
        this.notifier.success('Instance was submitted.');
        this.closed.emit();
        void this.router.navigate(['/clusters']);
      },
      error: () => {
        this.submitting.set(false);
        this.error.set('Error submitting cluster');
      },
    });
  }
}
