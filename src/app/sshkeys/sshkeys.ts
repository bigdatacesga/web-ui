import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Notifier } from '../core/notifier.service';
import { SshKey } from '../models';
import { KeyService } from '../services/key.service';
import { SshKeyItem } from './sshkey-item';

/** Allows to see the registered ssh keys and to add new keys. */
@Component({
  selector: 'app-sshkeys',
  imports: [FormsModule, SshKeyItem],
  templateUrl: './sshkeys.html',
})
export class SshKeys {
  private readonly keyService = inject(KeyService);
  private readonly notifier = inject(Notifier);

  protected readonly keys = signal<SshKey[]>([]);
  protected readonly errorMessage = signal('');
  protected pubkey = '';

  constructor() {
    this.load();
  }

  protected addKey(): void {
    this.keyService.create({ pubkey: this.pubkey.trim() }).subscribe({
      next: () => {
        this.pubkey = '';
        this.load();
      },
      error: () => this.notifier.error('The key could not be added'),
    });
  }

  protected onRemoved(key: SshKey): void {
    this.keys.update((keys) => keys.filter((k) => k !== key));
  }

  private load(): void {
    this.keyService.getAll().subscribe({
      next: (keys) => {
        this.keys.set(keys);
        this.errorMessage.set('');
      },
      error: () => this.errorMessage.set('Unable to connect to the Big Data service'),
    });
  }
}
