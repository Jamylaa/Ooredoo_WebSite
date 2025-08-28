import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OoredooHeaderComponent } from './ooredoo-header.component';

describe('OoredooHeaderComponent', () => {
  let component: OoredooHeaderComponent;
  let fixture: ComponentFixture<OoredooHeaderComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [OoredooHeaderComponent]
    });
    fixture = TestBed.createComponent(OoredooHeaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
