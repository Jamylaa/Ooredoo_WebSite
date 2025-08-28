import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BandeCommandeComponent } from './bande-commande.component';

describe('BandeCommandeComponent', () => {
  let component: BandeCommandeComponent;
  let fixture: ComponentFixture<BandeCommandeComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [BandeCommandeComponent]
    });
    fixture = TestBed.createComponent(BandeCommandeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
