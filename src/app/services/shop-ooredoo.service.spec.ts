import { TestBed } from '@angular/core/testing';

import { ShopOoredooService } from './shop-ooredoo.service';

describe('ShopOoredooService', () => {
  let service: ShopOoredooService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ShopOoredooService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
