import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegionsComponentsComponent } from './regions.component';

describe('RegionsComponentsComponent', () => {
  let component: RegionsComponentsComponent;
  let fixture: ComponentFixture<RegionsComponentsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RegionsComponentsComponent]
    });
    fixture = TestBed.createComponent(RegionsComponentsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
