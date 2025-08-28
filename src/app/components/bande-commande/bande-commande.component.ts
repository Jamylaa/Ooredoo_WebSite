import { Component, OnInit } from '@angular/core';
import { BandeCommandeService } from 'src/app/back-office/services/bande-commande.service';
import { BandeCommande } from 'src/app/models/bande-commande';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

@Component({
  selector: 'app-bande-commande',
  templateUrl: './bande-commande.component.html',
  styleUrls: ['./bande-commande.component.css']
})
export class BandeCommandeComponent implements OnInit {

  bandes: BandeCommande[] = [];
  newBande: BandeCommande = {
    libelle: '',
    quantite: 1,
    typeProduit: '',
    prixUnitaire: 0,
    formulaireIds: [],
    email:'',
  };
  msg = '';

  constructor(private bcService: BandeCommandeService) {}

  ngOnInit(): void {
    this.loadBandes();
  }

  loadBandes(): void {
    this.bcService.getAll().subscribe(data => this.bandes = data);
  }

  createBande(): void {
    if (!this.newBande.email || !this.validateEmail(this.newBande.email)) {
      this.msg = 'Veuillez saisir une adresse e-mail valide.';
      return;
    }
    this.bcService.create(this.newBande).subscribe({
      next: () => {
        this.msg = 'Bande de commande créée et envoyée à ' + this.newBande.email + ' !';
        this.newBande = {
          libelle: '', quantite: 1, typeProduit: '', prixUnitaire: 0, formulaireIds: [], email: ''
        };
        this.loadBandes();
      },
      error: () => {
        this.msg = 'Erreur lors de la création de la bande de commande.';
      }
    });
  }

  validateEmail(email: string): boolean {
    return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email);
  }

  deleteBande(idBC?: number): void {
    if (!idBC) return;
    this.bcService.delete(idBC).subscribe(() => this.loadBandes());
  }

  exportToPDF(bande: BandeCommande): void {
    const doc = new jsPDF();

    // Ajout du logo Ooredoo (nécessite PNG, SVG non supporté directement)
    // Remplacez ce commentaire par l'ajout du logo si vous avez un PNG :
    // doc.addImage('assets/img/logo/OoredooLogo.png', 'PNG', 10, 10, 40, 20);

    doc.setFontSize(18);
    doc.setTextColor(225, 27, 36); // Rouge Ooredoo
    doc.text('Bande de Commande', 70, 30);

    doc.setFontSize(12);
    doc.setTextColor(0, 0, 0);
    let y = 50;
    doc.text(`Libellé : ${bande.libelle}`, 20, y); y += 10;
    doc.text(`Type Produit : ${bande.typeProduit}`, 20, y); y += 10;
    doc.text(`Quantité : ${bande.quantite}`, 20, y); y += 10;
    doc.text(`Prix unitaire : ${bande.prixUnitaire} DT`, 20, y); y += 15;

    doc.save(`bande-commande-${bande.libelle}.pdf`);
  }
}