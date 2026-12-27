import { Component, input, output } from '@angular/core';

/** Minimal modal dialog styled with Bootstrap. Render it conditionally to open/close it. */
@Component({
  selector: 'app-modal',
  host: { '(document:keydown.escape)': 'closed.emit()' },
  template: `
    <div class="modal-backdrop show"></div>
    <div class="modal d-block" tabindex="-1" role="dialog" aria-modal="true">
      <div class="modal-dialog modal-lg modal-dialog-scrollable">
        <div class="modal-content">
          <div class="modal-header">
            <h4 class="modal-title">{{ heading() }}</h4>
            <button
              type="button"
              class="btn-close"
              aria-label="Close"
              (click)="closed.emit()"
            ></button>
          </div>
          <div class="modal-body">
            <ng-content />
          </div>
        </div>
      </div>
    </div>
  `,
})
export class Modal {
  readonly heading = input('');
  readonly closed = output<void>();
}
