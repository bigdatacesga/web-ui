import { Component, computed, inject, input, linkedSignal, output, signal } from '@angular/core';
import { Notifier } from '../core/notifier.service';
import { SshKey } from '../models';
import { KeyService } from '../services/key.service';

/** A registered SSH key with the actions to enable/disable it and to remove it. */
@Component({
  selector: 'app-sshkey-item',
  templateUrl: './sshkey-item.html',
})
export class SshKeyItem {
  private readonly keyService = inject(KeyService);
  private readonly notifier = inject(Notifier);

  readonly sshkey = input.required<SshKey>();
  readonly removed = output<void>();

  protected readonly expanded = signal(false);
  protected readonly enabled = linkedSignal(() => this.sshkey().enabled !== false);
  protected readonly shortKey = computed(() => {
    const pubkey = this.sshkey().pubkey;
    return pubkey.length > 45 ? `${pubkey.slice(0, 20)} ... ${pubkey.slice(-20)}` : pubkey;
  });

  protected removeKey(): void {
    this.keyService.remove(this.sshkey().id!).subscribe({
      next: () => this.removed.emit(),
      error: () =>
        this.notifier.error(
          'The Key could not be removed due to a server-side error. Please notify administrator',
        ),
    });
  }

  protected toggle(checkbox: HTMLInputElement): void {
    const { id, pubkey, type } = this.sshkey();
    const enabled = checkbox.checked;
    this.keyService.update({ id, pubkey, type, enabled }).subscribe({
      next: () => this.enabled.set(enabled),
      error: () => {
        // Undo the change of the checkbox
        checkbox.checked = this.enabled();
        this.notifier.error(
          'Key state could not be updated due to a server-side error. Please notify administrator',
        );
      },
    });
  }
}
