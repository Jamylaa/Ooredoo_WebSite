import { Component, OnInit } from '@angular/core';
import { FormulaireService } from 'src/app/back-office/services/formulaire.service';
import { Formulaire } from 'src/app/models/formulaire';

@Component({
  selector: 'app-formulaire',
  templateUrl: './formulaire.component.html'
})
export class FormulaireComponent implements OnInit {
  formulaires: Formulaire[] = [];
  newForm: Formulaire = { name: '', fields: [] };

  constructor(private formService: FormulaireService) {}

  ngOnInit(): void {
    this.loadForms();
  }

  loadForms(): void {
    this.formService.getAllFormulaires().subscribe(data => this.formulaires = data);
  }

  createForm(): void {
    this.formService.createFormulaire(this.newForm).subscribe(() => {
      this.newForm = { name: '', fields: [] };
      this.loadForms();
    });
  }

  deleteForm(idFormulaire?: number): void {
    if (!idFormulaire) return;
    this.formService.deleteFormulaire(idFormulaire).subscribe(() => this.loadForms());
  }
}