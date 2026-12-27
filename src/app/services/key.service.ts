import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { SshKey } from '../models';

/** SSH public keys of the user. */
@Injectable({ providedIn: 'root' })
export class KeyService {
  private readonly http = inject(HttpClient);

  getAll(): Observable<SshKey[]> {
    return this.http.get<SshKey[]>('/api/sshKeys');
  }

  get(id: number): Observable<SshKey> {
    return this.http.get<SshKey>(`/api/sshKeys/${id}`);
  }

  remove(id: number): Observable<unknown> {
    return this.http.delete(`/api/sshKeys/${id}`);
  }

  create(key: SshKey): Observable<unknown> {
    return this.http.post('/api/sshKeys', { ...key, enabled: true, type: 'droppedAttribute' });
  }

  update(key: SshKey): Observable<unknown> {
    return this.http.put(`/api/sshKeys/${key.id}`, key);
  }
}
