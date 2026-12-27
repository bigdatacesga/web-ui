import { HttpTestingController } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { IpRule } from '../models';
import { setupHttpTesting } from '../testing';
import { IpService } from './ip.service';

describe('IpService', () => {
  let http: HttpTestingController;
  let service: IpService;

  beforeEach(() => {
    http = setupHttpTesting();
    service = TestBed.inject(IpService);
  });

  afterEach(() => http.verify());

  it('lists the rules', () => {
    const rules: IpRule[] = [{ id: 1, address: '193.144.34.0', mask: '24', enabled: true }];
    let received: IpRule[] = [];
    service.getAll().subscribe((data) => (received = data));
    http.expectOne('/api/ips').flush(rules);
    expect(received).toEqual(rules);
  });

  it('creates rules enabled by default', () => {
    service.create({ address: '10.0.0.1', mask: '32' }).subscribe();
    const req = http.expectOne('/api/ips');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual({ address: '10.0.0.1', mask: '32', enabled: true });
    req.flush({});
  });

  it('updates and removes a rule by id', () => {
    const rule = { id: 2, address: '193.144.34.10', mask: '24', enabled: false };
    service.update(rule).subscribe();
    const put = http.expectOne('/api/ips/2');
    expect(put.request.method).toBe('PUT');
    expect(put.request.body).toEqual(rule);
    put.flush({});

    service.remove(2).subscribe();
    const del = http.expectOne('/api/ips/2');
    expect(del.request.method).toBe('DELETE');
    del.flush({});
  });
});
