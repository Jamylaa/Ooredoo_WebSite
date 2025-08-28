import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormArray, FormControl, Validators } from '@angular/forms';
import { Field } from 'src/app/models/field';
import { Formulaire } from 'src/app/models/formulaire';
import { FieldService } from '../../services/field.service';
import { FormulaireService } from '../../services/formulaire.service';

@Component({
  selector: 'app-form-builder',
  templateUrl: './form-builder.component.html',
  styleUrls: ['./form-builder.component.css']
})
export class FormBuilderComponent implements OnInit {

  form: FormGroup;
  availableFields: Field[] = [];

  constructor(
    private fb: FormBuilder,
    private fieldService: FieldService,
    private formulaireService: FormulaireService
  ) {
    this.form = this.fb.group({
      name: ['', Validators.required],
      fields: this.fb.array([], Validators.required)
    });
  }

  ngOnInit(): void {
    this.fieldService.getAvailableFields().subscribe(fields => {
      this.availableFields = fields;
    });
  }

  onCheckboxChange(e: any) {
    const fieldsArray: FormArray = this.form.get('fields') as FormArray;

    if (e.target.checked) {
      fieldsArray.push(new FormControl(JSON.parse(e.target.value)));
    } else {
      let i = 0;
      fieldsArray.controls.forEach((item: any) => {
        if (item.value.idField === JSON.parse(e.target.value).idField) {
          fieldsArray.removeAt(i);
          return;
        }
        i++;
      });
    }
  }

  onSubmit(): void {
    if (this.form.valid) {
      const newFormulaire: Formulaire = {
        idFormulaire: 0, // Le backend devrait générer l'ID
        ...this.form.value
      };
      this.formulaireService.createFormulaire(newFormulaire).subscribe({
        next: (createFormulaire) => {
          console.log('Formulaire créé avec succès !', createFormulaire);
          // Rediriger ou afficher un message de succès
        },
        error: (err) => {
          console.error('Erreur lors de la création du formulaire', err);
        }
      });
    }
  }
}
