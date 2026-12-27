import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IpRule } from '../models';
import { IpService } from '../services/ip.service';
import { IpRuleItem } from './iprule-item';

/** Allows to see the current firewall configuration and to add new rules. */
@Component({
  selector: 'app-firewall',
  imports: [FormsModule, IpRuleItem],
  templateUrl: './firewall.html',
})
export class Firewall {
  private readonly ipService = inject(IpService);

  protected readonly ips = signal<IpRule[]>([]);
  protected readonly errorMessage = signal('');
  protected newip = { address: '', mask: '' };

  constructor() {
    this.load();
  }

  protected addRule(): void {
    this.ipService.create(this.newip).subscribe({
      next: () => {
        this.newip = { address: '', mask: '' };
        this.load();
      },
      error: () => this.errorMessage.set('Unable to connect to the Big Data service'),
    });
  }

  protected onRemoved(ip: IpRule): void {
    this.ips.update((ips) => ips.filter((i) => i !== ip));
  }

  private load(): void {
    this.ipService.getAll().subscribe({
      next: (ips) => {
        this.ips.set(ips);
        this.errorMessage.set('');
      },
      error: () => this.errorMessage.set('Unable to connect to the Big Data service'),
    });
  }
}
