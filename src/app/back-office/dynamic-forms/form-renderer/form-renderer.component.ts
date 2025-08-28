import { Component, Input, OnInit, Output, EventEmitter } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Formulaire } from 'src/app/models/formulaire';
import { Field } from 'src/app/models/field';

@Component({
  selector: 'app-form-renderer',
  templateUrl: './form-renderer.component.html',
  styleUrls: ['./form-renderer.component.css']
})
export class FormRendererComponent implements OnInit {

  @Input() formulaire: Formulaire | null = null;
  @Output() formSubmit = new EventEmitter<any>();
  
  form: FormGroup = this.fb.group({});

  constructor(private fb: FormBuilder) { }

  ngOnInit(): void {
    if (this.formulaire) {
      this.buildForm(this.formulaire.fields);
    }
  }

  private buildForm(fields: Field[]): void {
    fields.forEach(field => {
      // Pour l'instant, seule la validation 'required' est gérée de manière simple
      const control = this.fb.control('', Validators.required);
      this.form.addControl(field.name, control);
    });
  }

  onSubmit(): void {
    if (this.form.valid) {
      this.formSubmit.emit(this.form.value);
    } else {
       this.form.markAllAsTouched();
    }
  }
}
