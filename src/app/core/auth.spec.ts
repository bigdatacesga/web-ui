import { HttpClient } from '@angular/common/http';
import { HttpTestingController } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { setupHttpTesting } from '../testing';
import { AuthService } from './auth.service';

describe('authentication', () => {
  let http: HttpTestingController;
  let client: HttpClient;

  beforeEach(() => {
    http = setupHttpTesting();
    client = TestBed.inject(HttpClient);
  });

  afterEach(() => http.verify());

  it('stores the session after a successful login', () => {
    const auth = TestBed.inject(AuthService);
    auth.login('jdoe', 'p&ss=word').subscribe();

    const req = http.expectOne('/api/authenticate');
    expect(req.request.headers.get('Content-Type')).toBe('application/x-www-form-urlencoded');
    expect(req.request.body).toBe('username=jdoe&password=p%26ss%3Dword');
    req.flush({ token: 'abc', expires: Date.now() + 60000 });

    expect(auth.username()).toBe('jdoe');
    expect(auth.validToken()).toBe('abc');

    auth.logout();
    expect(auth.username()).toBeNull();
    expect(auth.validToken()).toBeNull();
  });

  it('does not keep a session after a failed login', () => {
    vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);
    const auth = TestBed.inject(AuthService);
    auth.login('jdoe', 'wrong').subscribe({ error: () => undefined });
    http.expectOne('/api/authenticate').flush({}, { status: 401, statusText: 'Unauthorized' });
    expect(auth.validToken()).toBeNull();
  });

  it('adds the token to the request headers', () => {
    sessionStorage.setItem('token', 'abc');
    sessionStorage.setItem('expires', String(Date.now() + 60000));
    client.get('/api/ips').subscribe();
    const req = http.expectOne('/api/ips');
    expect(req.request.headers.get('x-auth-token')).toBe('abc');
    req.flush([]);
  });

  it('does not send missing or expired tokens', () => {
    client.get('/api/ips').subscribe();
    const anonymous = http.expectOne('/api/ips');
    expect(anonymous.request.headers.has('x-auth-token')).toBe(false);
    anonymous.flush([]);

    sessionStorage.setItem('token', 'abc');
    sessionStorage.setItem('expires', String(Date.now() - 1000));
    client.get('/api/ips').subscribe();
    const expired = http.expectOne('/api/ips');
    expect(expired.request.headers.has('x-auth-token')).toBe(false);
    expired.flush([]);
  });

  it('redirects to the login page when authentication is required', () => {
    const navigate = vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);
    let status = 0;
    client.get('/api/ips').subscribe({ error: (error) => (status = error.status) });
    http.expectOne('/api/ips').flush({}, { status: 401, statusText: 'Unauthorized' });
    expect(navigate).toHaveBeenCalledWith(['/login']);
    expect(status).toBe(401);
  });

  it('does not redirect on other errors', () => {
    const navigate = vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);
    client.get('/api/ips').subscribe({ error: () => undefined });
    http.expectOne('/api/ips').flush({}, { status: 500, statusText: 'Server Error' });
    expect(navigate).not.toHaveBeenCalled();
  });
});
