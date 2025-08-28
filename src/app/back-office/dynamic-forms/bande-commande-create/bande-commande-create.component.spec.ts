import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BandeCommandeCreateComponent } from './bande-commande-create.component';

describe('BandeCommandeCreateComponent', () => {
  let component: BandeCommandeCreateComponent;
  let fixture: ComponentFixture<BandeCommandeCreateComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [BandeCommandeCreateComponent]
    });
    fixture = TestBed.createComponent(BandeCommandeCreateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
