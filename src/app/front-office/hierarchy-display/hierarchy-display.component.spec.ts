import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HierarchyDisplayComponent } from './hierarchy-display.component';

describe('HierarchyDisplayComponent', () => {
  let component: HierarchyDisplayComponent;
  let fixture: ComponentFixture<HierarchyDisplayComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [HierarchyDisplayComponent]
    });
    fixture = TestBed.createComponent(HierarchyDisplayComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
