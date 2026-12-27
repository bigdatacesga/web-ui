import { HttpTestingController } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { setupHttpTesting } from '../testing';
import { KeyService } from './key.service';

describe('KeyService', () => {
  let http: HttpTestingController;
  let service: KeyService;

  beforeEach(() => {
    http = setupHttpTesting();
    service = TestBed.inject(KeyService);
  });

  afterEach(() => http.verify());

  it('lists the keys', () => {
    let count = 0;
    service.getAll().subscribe((keys) => (count = keys.length));
    http.expectOne('/api/sshKeys').flush([{ id: 1, pubkey: 'ssh-rsa AAAA', enabled: true }]);
    expect(count).toBe(1);
  });

  it('creates keys enabled by default', () => {
    service.create({ pubkey: 'ssh-rsa AAAA' }).subscribe();
    const req = http.expectOne('/api/sshKeys');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual({
      pubkey: 'ssh-rsa AAAA',
      enabled: true,
      type: 'droppedAttribute',
    });
    req.flush({});
  });

  it('updates and removes a key by id', () => {
    service.update({ id: 3, pubkey: 'ssh-rsa AAAA', enabled: false }).subscribe();
    const put = http.expectOne('/api/sshKeys/3');
    expect(put.request.method).toBe('PUT');
    put.flush({});

    service.remove(3).subscribe();
    const del = http.expectOne('/api/sshKeys/3');
    expect(del.request.method).toBe('DELETE');
    del.flush({});
  });
});
