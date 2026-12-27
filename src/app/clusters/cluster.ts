import { ClusterEntry } from '../models';

export interface Cluster {
  uri: string;
  name: string;
  status: string;
  product: string;
  version: string;
  id: string;
}

/** Builds a cluster from an entry of the PaaS listing: clusters/<user>/<product>/<version>/<id> */
export function parseCluster(entry: ClusterEntry): Cluster {
  const parts = entry.uri.split('/');
  const ok = entry.result === 'success';
  return {
    uri: entry.uri,
    name: (ok && entry.data?.name) || '',
    status: (ok && entry.data?.status) || '',
    product: parts[2] ?? '',
    version: parts[3] ?? '',
    id: parts[4] ?? '',
  };
}

export function isActive(cluster: Cluster): boolean {
  return !/destroyed/.test(cluster.status);
}

/** Sorts by product, version and id, all of them in descending order. */
export function reverseSortByProductAndId(c1: Cluster, c2: Cluster): number {
  return (
    c2.product.localeCompare(c1.product) ||
    c2.version.localeCompare(c1.version) ||
    parseInt(c2.id, 10) - parseInt(c1.id, 10) ||
    0
  );
}
