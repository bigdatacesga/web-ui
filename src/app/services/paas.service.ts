import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import {
  ClusterList,
  ClusterNodes,
  OptionValues,
  Product,
  ProductList,
  ProductOptions,
  ProductVersions,
} from '../models';

const BASE_URL = '/bigdata/api/v1';

/** Service to communicate with the Big Data PaaS backend. */
@Injectable({ providedIn: 'root' })
export class PaasService {
  private readonly http = inject(HttpClient);

  listProducts(): Observable<ProductList> {
    return this.http.get<ProductList>(`${BASE_URL}/products`);
  }

  showServiceVersions(name: string): Observable<ProductVersions> {
    return this.http.get<ProductVersions>(`${BASE_URL}/products/${name}`);
  }

  showService(name: string, version: string): Observable<Product> {
    return this.http.get<Product>(`${BASE_URL}/products/${name}/${version}`);
  }

  getProductOptions(name: string, version: string): Observable<ProductOptions> {
    return this.http.get<ProductOptions>(`${BASE_URL}/products/${name}/${version}/options`);
  }

  /**
   * Lists clusters, optionally narrowed by user, product and version.
   * Each filter is only taken into account when the previous ones are given.
   */
  listInstances(
    username?: string | null,
    name?: string | null,
    version?: string | null,
  ): Observable<ClusterList> {
    let url = `${BASE_URL}/clusters`;
    for (const part of [username, name, version]) {
      if (!part) {
        break;
      }
      url += `/${part}`;
    }
    return this.http.get<ClusterList>(url);
  }

  showInstance(instancePath: string): Observable<unknown> {
    return this.http.get(`${BASE_URL}/${instancePath}`);
  }

  showInstanceNodes(instancePath: string): Observable<ClusterNodes> {
    return this.http.get<ClusterNodes>(`${BASE_URL}/${instancePath}/nodes`);
  }

  destroyInstance(instancePath: string): Observable<unknown> {
    return this.http.delete(`${BASE_URL}/${instancePath}`);
  }

  launchInstance(options: OptionValues, name: string, version: string): Observable<unknown> {
    return this.http.post(`${BASE_URL}/products/${name}/${version}`, options);
  }

  testAuth(): Observable<unknown> {
    return this.http.get(`${BASE_URL}/test`);
  }
}
