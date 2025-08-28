import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShopOoredooComponent } from './shop-ooredoo.component';

describe('ShopOoredooComponent', () => {
  let component: ShopOoredooComponent;
  let fixture: ComponentFixture<ShopOoredooComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ShopOoredooComponent]
    });
    fixture = TestBed.createComponent(ShopOoredooComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
