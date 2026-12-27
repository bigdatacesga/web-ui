import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { IpRule } from '../models';

/** Firewall rules (allowed IPs/subnets) of the user. */
@Injectable({ providedIn: 'root' })
export class IpService {
  private readonly http = inject(HttpClient);

  getAll(): Observable<IpRule[]> {
    return this.http.get<IpRule[]>('/api/ips');
  }

  get(id: number): Observable<IpRule> {
    return this.http.get<IpRule>(`/api/ips/${id}`);
  }

  remove(id: number): Observable<unknown> {
    return this.http.delete(`/api/ips/${id}`);
  }

  create(ip: IpRule): Observable<unknown> {
    return this.http.post('/api/ips', { ...ip, enabled: true });
  }

  // To update an IP use e.g. {id: 2, address: "193.144.34.10", mask: "24", enabled: false}
  update(ip: IpRule): Observable<unknown> {
    return this.http.put(`/api/ips/${ip.id}`, ip);
  }
}
