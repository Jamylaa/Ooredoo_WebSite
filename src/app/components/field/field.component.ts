 import { Component, OnInit } from '@angular/core';
import { Field } from 'src/app/models/field';
import { FormulaireService } from 'src/app/back-office/services/formulaire.service';

@Component({
  selector: 'app-field',
  templateUrl: './field.component.html',
  styleUrls: ['./field.component.css']
})
export class FieldComponent implements OnInit{
 
  fields: Field[] = [];
  newField: Field = { name: '', type: '' };

  constructor(private service: FormulaireService) {}

  ngOnInit(): void {
    this.loadFields();
}

  loadFields() {
    this.service.getAllFields().subscribe(data => this.fields = data);
  }

  addField() {
    this.service.createField(this.newField).subscribe(() => {
      this.newField = { name: '', type: '' };
      this.loadFields();
    });
  }

  deleteField(idField: number) {
    this.service.deleteField(idField).subscribe(() => this.loadFields());
  }
}
