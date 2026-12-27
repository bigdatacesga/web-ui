import { Component, computed, inject, input, linkedSignal, output } from '@angular/core';
import { Notifier } from '../core/notifier.service';
import { IpRule } from '../models';
import { IpService } from '../services/ip.service';

/** A firewall rule with the actions to enable/disable it and to remove it. */
@Component({
  selector: 'app-iprule-item',
  host: { class: 'row align-items-center pb-2' },
  template: `
    <div class="col-5" [class.rule-disabled]="!enabled()">{{ text() }}</div>
    <div class="col-2">
      <input
        #checkbox
        type="checkbox"
        class="form-check-input"
        [attr.aria-label]="'Enable ' + text()"
        [checked]="enabled()"
        (change)="toggle(checkbox)"
      />
    </div>
    <div class="col-5">
      <button type="button" class="btn btn-danger" (click)="removeRule()">
        <i class="fa-solid fa-trash-can"></i> Remove
      </button>
    </div>
  `,
})
export class IpRuleItem {
  private readonly ipService = inject(IpService);
  private readonly notifier = inject(Notifier);

  readonly iprule = input.required<IpRule>();
  readonly removed = output<void>();

  protected readonly enabled = linkedSignal(() => this.iprule().enabled !== false);
  protected readonly text = computed(() => {
    const { address, mask } = this.iprule();
    return address + (Number(mask) > 0 ? ` / ${mask}` : '');
  });

  protected removeRule(): void {
    this.ipService.remove(this.iprule().id!).subscribe({
      next: () => this.removed.emit(),
      error: () =>
        this.notifier.error(
          'The IP could not be removed due to a server-side error. Please notify administrator',
        ),
    });
  }

  protected toggle(checkbox: HTMLInputElement): void {
    const { id, address, mask } = this.iprule();
    const enabled = checkbox.checked;
    this.ipService.update({ id, address, mask, enabled }).subscribe({
      next: () => this.enabled.set(enabled),
      error: () => {
        // Undo the change of the checkbox
        checkbox.checked = this.enabled();
        this.notifier.error(
          'Rule state could not be updated due to a server-side error. Please notify administrator',
        );
      },
    });
  }
}
