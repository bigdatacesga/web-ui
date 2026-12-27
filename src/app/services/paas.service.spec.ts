import { HttpTestingController } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { setupHttpTesting } from '../testing';
import { PaasService } from './paas.service';

describe('PaasService', () => {
  let http: HttpTestingController;
  let service: PaasService;

  beforeEach(() => {
    http = setupHttpTesting();
    service = TestBed.inject(PaasService);
  });

  afterEach(() => http.verify());

  it('lists the products', () => {
    let products: string[] = [];
    service.listProducts().subscribe((data) => (products = data.products));
    http.expectOne('/bigdata/api/v1/products').flush({ products: ['mongodb', 'cassandra'] });
    expect(products).toEqual(['mongodb', 'cassandra']);
  });

  it('retrieves versions, details and options of a product', () => {
    service.showServiceVersions('mongodb').subscribe();
    service.showService('mongodb', '3.2').subscribe();
    service.getProductOptions('mongodb', '3.2').subscribe();
    http.expectOne('/bigdata/api/v1/products/mongodb').flush({});
    http.expectOne('/bigdata/api/v1/products/mongodb/3.2').flush({});
    http.expectOne('/bigdata/api/v1/products/mongodb/3.2/options').flush({});
  });

  it('narrows the list of clusters by user, product and version', () => {
    service.listInstances().subscribe();
    http.expectOne('/bigdata/api/v1/clusters').flush({ clusters: [] });
    service.listInstances('jdoe').subscribe();
    http.expectOne('/bigdata/api/v1/clusters/jdoe').flush({ clusters: [] });
    service.listInstances('jdoe', 'mongodb').subscribe();
    http.expectOne('/bigdata/api/v1/clusters/jdoe/mongodb').flush({ clusters: [] });
    service.listInstances('jdoe', 'mongodb', '3.2').subscribe();
    http.expectOne('/bigdata/api/v1/clusters/jdoe/mongodb/3.2').flush({ clusters: [] });
  });

  it('ignores the product filter when no user is given', () => {
    service.listInstances(null, 'mongodb', '3.2').subscribe();
    http.expectOne('/bigdata/api/v1/clusters').flush({ clusters: [] });
  });

  it('shows the nodes of a cluster and destroys it', () => {
    service.showInstanceNodes('clusters/jdoe/mongodb/3.2/1').subscribe();
    http.expectOne('/bigdata/api/v1/clusters/jdoe/mongodb/3.2/1/nodes').flush({ nodes: [] });
    service.destroyInstance('clusters/jdoe/mongodb/3.2/1').subscribe();
    const req = http.expectOne('/bigdata/api/v1/clusters/jdoe/mongodb/3.2/1');
    expect(req.request.method).toBe('DELETE');
    req.flush({});
  });

  it('launches a new cluster with the given options', () => {
    service.launchInstance({ size: 2 }, 'mongodb', '3.2').subscribe();
    const req = http.expectOne('/bigdata/api/v1/products/mongodb/3.2');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual({ size: 2 });
    req.flush({});
  });
});
