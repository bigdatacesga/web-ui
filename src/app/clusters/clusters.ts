import { Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../core/auth.service';
import { Notifier } from '../core/notifier.service';
import { PaasService } from '../services/paas.service';
import { Loading } from '../shared/loading';
import { Cluster, isActive, parseCluster, reverseSortByProductAndId } from './cluster';
import { ClusterInfo } from './cluster-info';

const AUTO_REFRESH_MILLISECONDS = 30000;
const AUTO_REFRESH_COUNT = 100;

/** Allows to see the active clusters and the history of destroyed ones. */
@Component({
  selector: 'app-clusters',
  imports: [RouterLink, Loading, ClusterInfo],
  templateUrl: './clusters.html',
})
export class Clusters {
  private readonly paas = inject(PaasService);
  private readonly notifier = inject(Notifier);
  private readonly username = inject(AuthService).username();

  private readonly clusters = signal<Cluster[]>([]);
  protected readonly clustersActive = computed(() => this.clusters().filter(isActive));
  protected readonly clustersInactive = computed(() =>
    this.clusters().filter((cluster) => !isActive(cluster)),
  );

  protected readonly loading = signal(true);
  protected readonly error = signal('');
  // By default we show cluster history
  protected readonly historyEnabled = signal(true);
  /** Cluster whose details are shown in the info dialog. */
  protected readonly selected = signal<Cluster | undefined>(undefined);

  constructor() {
    this.loadData();
    // Run the autorefresh a limited number of times
    let remaining = AUTO_REFRESH_COUNT;
    const timer = setInterval(() => {
      this.loadData();
      if (--remaining <= 0) {
        clearInterval(timer);
      }
    }, AUTO_REFRESH_MILLISECONDS);
    inject(DestroyRef).onDestroy(() => clearInterval(timer));
  }

  protected refresh(): void {
    this.loading.set(true);
    this.loadData();
  }

  protected destroyInstance(cluster: Cluster): void {
    this.paas.destroyInstance(cluster.uri).subscribe({
      next: () => {
        this.notifier.success('Cluster is being destroyed');
        this.loadData();
      },
      error: () => this.notifier.error('Could not destroy instance'),
    });
  }

  private loadData(): void {
    this.paas.listInstances(this.username).subscribe({
      next: (data) => {
        this.clusters.set(data.clusters.map(parseCluster).sort(reverseSortByProductAndId));
        this.error.set('');
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Failed to retrieve the list of clusters from the PaaS service');
        this.loading.set(false);
      },
    });
  }
}
