import { HttpTestingController } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { setupHttpTesting } from '../testing';
import { Launcher } from './launcher';

describe('Launcher', () => {
  let http: HttpTestingController;

  beforeEach(() => {
    http = setupHttpTesting();
  });

  afterEach(() => http.verify());

  it('submits required and optional values and goes to the clusters view', async () => {
    const navigate = vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);
    const fixture = TestBed.createComponent(Launcher);
    fixture.componentRef.setInput('product', {
      name: 'mongodb',
      version: '3.2',
      description: 'MongoDB',
    });
    fixture.componentRef.setInput('options', {
      required: { size: 2 },
      optional: { disks: 1, memory: null },
      descriptions: { size: 'number of worker nodes' },
    });
    let closed = false;
    fixture.componentInstance.closed.subscribe(() => (closed = true));
    await fixture.whenStable();

    const element = fixture.nativeElement as HTMLElement;
    expect(element.textContent).toContain('number of worker nodes');
    const size = element.querySelector<HTMLInputElement>('#required-size')!;
    expect(size.value).toBe('2');
    size.value = '5';
    size.dispatchEvent(new Event('input'));
    await fixture.whenStable();

    element.querySelector('form')!.dispatchEvent(new Event('submit'));
    const req = http.expectOne('/bigdata/api/v1/products/mongodb/3.2');
    expect(req.request.body).toEqual({ size: 5, disks: 1 });
    req.flush({});

    expect(closed).toBe(true);
    expect(navigate).toHaveBeenCalledWith(['/clusters']);
  });
});
