import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { BandeCommandeService } from '../../services/bande-commande.service';
import { FormulaireService } from '../../services/formulaire.service';
import { Formulaire } from 'src/app/models/formulaire';
import { BandeCommande } from 'src/app/models/bande-commande';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { Field } from 'src/app/models/field';
import { FieldService } from '../../services/field.service';

@Component({
  selector: 'app-bande-commande-create',
  templateUrl: './bande-commande-create.component.html',
  styleUrls: ['./bande-commande-create.component.css']
})
export class BandeCommandeCreateComponent implements OnInit {

  bcForm!: FormGroup;
  availableFormulaires: Formulaire[] = [];
  selectedFormulaire: Formulaire | null = null;
  dynamicFormData: any = null;
  fields: Field[] = [];
  constructor(
    private fb: FormBuilder,
    private bcService: BandeCommandeService,
    private formulaireService: FormulaireService,
    private fieldService: FieldService
  ) {}

  ngOnInit(): void {
    this.bcForm = this.fb.group({
      libelle: ['', Validators.required],
      quantite: [1, [Validators.required, Validators.min(1)]],
      typeProduit: ['', Validators.required],
      prixUnitaire: [0.0, [Validators.required, Validators.min(0)]],
      formulaireId: [null, Validators.required],
    });

    // Champs en dur pour test
    this.fields = [
      { name: 'libelle', type: 'text', label: 'Libellé' },
      { name: 'quantite', type: 'number', label: 'Quantité' },
      { name: 'typeProduit', type: 'text', label: 'Type de produit' },
      { name: 'prixUnitaire', type: 'number', label: 'Prix unitaire' }
    ];

    this.formulaireService.getAllFormulaires().subscribe(data => {
      this.availableFormulaires = data;
    });

    this.bcForm.get('formulaireId')?.valueChanges.subscribe(id => {
      this.selectedFormulaire = this.availableFormulaires.find(f => f.idFormulaire === +id) || null;
    });
  }

  onDynamicFormSubmit(data: any): void {
    this.dynamicFormData = data;
    this.createBandeCommande();
  }

  testClick() {
    console.log('Bouton cliqué');
  }

  createBandeCommande(): void {
    console.log('Méthode createBandeCommande appelée');
    if (this.bcForm.invalid) {
      this.bcForm.markAllAsTouched();
      return;
    }

    const formValues = this.bcForm.value;
    const finalBC: BandeCommande = {
      libelle: formValues.libelle,
      quantite: formValues.quantite,
      typeProduit: formValues.typeProduit,
      prixUnitaire: formValues.prixUnitaire,
      formulaireIds: [] // ou undefined si non utilisé
    };

    this.bcService.create(finalBC).subscribe({
      next: (createdBC) => {
        console.log('Bande de commande créée !', createdBC);
        this.generatePDF();
      },
      error: (err) => console.error('Erreur de création', err)
    });
  }

  generatePDF(): void {
    const DATA = document.getElementById('bc-pdf-content');
    if (DATA) {
      html2canvas(DATA).then(canvas => {
        const imgData = canvas.toDataURL('image/png');
        const pdf = new jsPDF('p', 'mm', 'a4');
        const imgProps = pdf.getImageProperties(imgData);
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
        pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
        pdf.save('bande-commande.pdf');
      });
    }
  }
}