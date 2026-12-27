/** Shapes of the payloads exchanged with the REST backends. */

export interface AuthResponse {
  token: string;
  expires: number;
}

export interface ProductList {
  products: string[];
}

export interface ProductVersions {
  versions: string[];
}

export interface Product {
  name: string;
  version: string;
  description: string;
  dn?: string;
  logo_url?: string;
}

export type OptionValues = Record<string, number | string | null>;

export interface ProductOptions {
  required: OptionValues;
  optional: OptionValues;
  advanced?: OptionValues;
  descriptions: Record<string, string>;
}

export interface ClusterEntry {
  uri: string;
  result: string;
  data?: { name: string; status: string };
}

export interface ClusterList {
  clusters: ClusterEntry[];
}

export interface ClusterNode {
  name: string;
  status: string;
  cpu: number;
  mem: number;
  disks: { name: string }[];
  networks: { address: string }[];
  host: string;
}

export interface ClusterNodes {
  nodes: ClusterNode[];
}

export interface IpRule {
  id?: number;
  address: string;
  mask: string | number;
  enabled?: boolean;
}

export interface SshKey {
  id?: number;
  pubkey: string;
  type?: string;
  enabled?: boolean;
}
