import { HttpTestingController } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { setupHttpTesting } from '../testing';
import { isActive, parseCluster, reverseSortByProductAndId } from './cluster';
import { Clusters } from './clusters';

const entry = (uri: string, status: string) => ({
  uri,
  result: 'success',
  data: { name: 'test', status },
});

describe('cluster helpers', () => {
  it('extracts product, version and id from the uri', () => {
    const cluster = parseCluster(entry('clusters/jdoe/mongodb/3.2/12', 'running'));
    expect(cluster).toEqual({
      uri: 'clusters/jdoe/mongodb/3.2/12',
      name: 'test',
      status: 'running',
      product: 'mongodb',
      version: '3.2',
      id: '12',
    });
  });

  it('leaves name and status empty when the cluster could not be read', () => {
    const cluster = parseCluster({ uri: 'clusters/jdoe/mongodb/3.2/12', result: 'failure' });
    expect(cluster.name).toBe('');
    expect(cluster.status).toBe('');
    expect(isActive(cluster)).toBe(true);
  });

  it('sorts by product, version and numeric id in descending order', () => {
    const ids = ['mongodb/3.2/9', 'cassandra/2.0/1', 'mongodb/3.2/10', 'mongodb/3.4/1']
      .map((path) => parseCluster(entry(`clusters/jdoe/${path}`, 'running')))
      .sort(reverseSortByProductAndId)
      .map((cluster) => `${cluster.product}/${cluster.version}/${cluster.id}`);
    expect(ids).toEqual(['mongodb/3.4/1', 'mongodb/3.2/10', 'mongodb/3.2/9', 'cassandra/2.0/1']);
  });
});

describe('Clusters', () => {
  let http: HttpTestingController;

  beforeEach(() => {
    http = setupHttpTesting();
    sessionStorage.setItem('username', 'jdoe');
  });

  afterEach(() => http.verify());

  it('separates active clusters from destroyed ones', async () => {
    const fixture = TestBed.createComponent(Clusters);
    http.expectOne('/bigdata/api/v1/clusters/jdoe').flush({
      clusters: [
        entry('clusters/jdoe/mongodb/3.2/1', 'destroyed'),
        entry('clusters/jdoe/mongodb/3.2/2', 'running'),
      ],
    });
    await fixture.whenStable();

    const tables = (fixture.nativeElement as HTMLElement).querySelectorAll('tbody');
    expect(tables.length).toBe(2);
    expect(tables[0].textContent).toContain('running');
    expect(tables[0].textContent).toContain('Destroy');
    expect(tables[1].textContent).toContain('destroyed');
    fixture.destroy();
  });

  it('destroys a cluster and reloads the list', async () => {
    const fixture = TestBed.createComponent(Clusters);
    http
      .expectOne('/bigdata/api/v1/clusters/jdoe')
      .flush({ clusters: [entry('clusters/jdoe/mongodb/3.2/2', 'running')] });
    await fixture.whenStable();

    const element = fixture.nativeElement as HTMLElement;
    element.querySelector<HTMLButtonElement>('.btn-danger')!.click();
    const req = http.expectOne('/bigdata/api/v1/clusters/jdoe/mongodb/3.2/2');
    expect(req.request.method).toBe('DELETE');
    req.flush({});
    http.expectOne('/bigdata/api/v1/clusters/jdoe').flush({ clusters: [] });
    await fixture.whenStable();

    expect(element.querySelector('#no-active-clusters')).not.toBeNull();
    expect(element.querySelector('#empty-history')).not.toBeNull();
    fixture.destroy();
  });
});
