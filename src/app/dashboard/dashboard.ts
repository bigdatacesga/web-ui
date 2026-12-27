import { Component, WritableSignal, computed, inject, signal } from '@angular/core';
import { Observable } from 'rxjs';
import { AuthService } from '../core/auth.service';
import { IpService } from '../services/ip.service';
import { KeyService } from '../services/key.service';
import { PaasService } from '../services/paas.service';
import { Stat, StatData } from '../shared/stat';

type Figure = number | string;

/** Home view: a summary of the resources of the user. */
@Component({
  selector: 'app-dashboard',
  imports: [Stat],
  template: `
    <h1 class="page-header">Dashboard</h1>
    <div class="row g-4">
      @for (stat of stats(); track stat.link) {
        <app-stat [statData]="stat" />
      }
    </div>
  `,
})
export class Dashboard {
  private readonly products = signal<Figure>('Loading...');
  private readonly clusters = signal<Figure>('Loading...');
  private readonly ips = signal<Figure>('Loading...');
  private readonly keys = signal<Figure>('Loading...');

  protected readonly stats = computed<StatData[]>(() => [
    {
      link: '/products',
      comments: 'PaaS products',
      colour: 'yellow',
      icon: 'table-list',
      number: this.products(),
    },
    {
      link: '/clusters',
      comments: 'PaaS Clusters',
      colour: 'green',
      icon: 'cubes',
      number: this.clusters(),
    },
    {
      link: '/firewall',
      comments: 'Allowed IPs',
      colour: 'yellow',
      icon: 'arrows-left-right',
      number: this.ips(),
    },
    { link: '/sshkeys', comments: 'SSH Keys', colour: 'green', icon: 'key', number: this.keys() },
  ]);

  constructor() {
    const paas = inject(PaasService);
    const username = inject(AuthService).username();
    this.count(inject(IpService).getAll(), (ips) => ips.length, this.ips);
    this.count(inject(KeyService).getAll(), (keys) => keys.length, this.keys);
    this.count(paas.listInstances(username), (data) => data.clusters.length, this.clusters);
    this.count(paas.listProducts(), (data) => data.products.length, this.products);
  }

  private count<T>(
    source: Observable<T>,
    size: (data: T) => number,
    figure: WritableSignal<Figure>,
  ): void {
    source.subscribe({
      next: (data) => figure.set(size(data)),
      error: () => figure.set('N/A'),
    });
  }
}
