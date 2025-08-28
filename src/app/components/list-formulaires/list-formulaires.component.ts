 import { Component, OnInit } from '@angular/core';
import { FormulaireService } from 'src/app/back-office/services/formulaire.service';
import { Formulaire } from 'src/app/models/formulaire';

@Component({
  selector: 'app-list-formulaires',
  templateUrl: './list-formulaires.component.html',
  styleUrls: ['./list-formulaires.component.css']
})
export class ListFormulairesComponent  implements OnInit {

   formulaires: Formulaire[] = [];

  constructor(private service: FormulaireService) {}

  ngOnInit(): void {
    this.service.getAllFormulaires().subscribe(data => this.formulaires = data);
  }
}