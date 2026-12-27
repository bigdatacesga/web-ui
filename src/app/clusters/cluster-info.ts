import { DecimalPipe } from '@angular/common';
import { Component, inject, input, output, signal } from '@angular/core';
import { toObservable } from '@angular/core/rxjs-interop';
import { switchMap } from 'rxjs';
import { ClusterNode } from '../models';
import { PaasService } from '../services/paas.service';
import { Modal } from '../shared/modal';
import { Cluster } from './cluster';

/** Dialog with the details of the nodes of a given cluster. */
@Component({
  selector: 'app-cluster-info',
  imports: [DecimalPipe, Modal],
  templateUrl: './cluster-info.html',
})
export class ClusterInfo {
  private readonly paas = inject(PaasService);

  readonly cluster = input.required<Cluster>();
  readonly closed = output<void>();

  protected readonly nodes = signal<ClusterNode[]>([]);
  protected readonly error = signal('');

  constructor() {
    toObservable(this.cluster)
      .pipe(switchMap((cluster) => this.paas.showInstanceNodes(cluster.uri)))
      .subscribe({
        next: (data) => this.nodes.set(data.nodes),
        error: () => this.error.set('Error retrieving cluster information'),
      });
  }

  protected shortHost(host: string | undefined): string {
    return (host ?? '').replace('.node.int.cesga.es', '');
  }
}
