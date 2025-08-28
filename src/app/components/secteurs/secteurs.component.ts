import { Component, OnInit } from '@angular/core';
import { SecteurService } from 'src/app/back-office/services/secteur.service';
import { Secteur } from 'src/app/models/secteur';
import { Zone } from 'src/app/models/zone';
import { ZoneService } from 'src/app/back-office/services/zone.service';
import { User } from 'src/app/models/user';
import { UserServiceService } from 'src/app/services/userService.service';

@Component({
  selector: 'app-secteurs',
  templateUrl: './secteurs.component.html',
  styleUrls: ['./secteurs.component.css']
})
export class SecteursComponent implements OnInit {
  secteurs: Secteur[] = [];
  searchTerm = '';
  editMode = false;
  selectedSecteur: Secteur | null = null;
  newSecteurName = '';
  showModal = false;
  zones: Zone[] = [];
  users: User[] = [];
  chefSecteurs: User[] = [];
  selectedZoneId: number | null = null;
  selectedChefId: number | null = null;
  newSecteurChefId: number | null = null;
  showAssignModal = false;

  constructor(
    private secteurService: SecteurService,
    private zoneService: ZoneService,
    private userService: UserServiceService
  ) {}

  ngOnInit(): void {
    this.loadAllSecteurs();
    this.loadZones();
    this.loadUsers();
  }

   loadAllSecteurs() {
    this.secteurService.getSecteurs().subscribe({
      next: (secteurs) => (this.secteurs = secteurs),
      error: () => alert('Erreur chargement de toutes les secteurs'),
    });
  }

  loadZones() {
    this.zoneService.getZones().subscribe({
      next: (zones) => (this.zones = zones),
    //  error: () => alert('Erreur chargement zones'),
    });
  }

  loadUsers() {
    this.userService.getUsersByRole('CHEF_SECTEUR').subscribe({
      next: (users) => {
        console.log('Chefs de secteur chargés:', users);
        this.chefSecteurs = users;
      },
      error: (err) => {
        console.error('Erreur chargement des chefs de secteur:', err);
        alert('Erreur chargement des chefs de secteur');
      },
    });
  }

  loadSecteursByZone(idZone: number) {
    this.secteurService.getSecteursByZone_IdZone(idZone).subscribe({
      next: (secteurs) => (this.secteurs = secteurs),
      error: () => alert('Erreur chargement secteurs'),
    });
  }

  loadSecteursByChef(idUser: number) {
    this.secteurService.getByChef(idUser).subscribe({
      next: (secteurs) => (this.secteurs = secteurs),
      error: () => alert('Erreur chargement secteurs du chef'),
    });
  }

  assignChefSecteur() {
    if (this.selectedSecteur && this.selectedChefId) {
      this.secteurService
        .assignChefSecteur(this.selectedSecteur.idSecteur!, this.selectedChefId)
        .subscribe({
      next: () => {
        alert('Chef assigné avec succès');
            this.loadAllSecteurs();
            this.closeAssignModal();
      },
          error: () => alert("Erreur lors de l'assignation du chef"),
    });
    }
  }

  removeChefSecteur(idSecteur: number) {
    if (confirm('Retirer le chef de ce secteur ?')) {
    this.secteurService.removeChefSecteur(idSecteur).subscribe({
      next: () => {
        alert('Chef retiré avec succès');
          this.loadAllSecteurs();
      },
        error: () => alert('Erreur lors du retrait du chef'),
    });
    }
  }

  filterSecteurs(): Secteur[] {
    return this.secteurs.filter((secteur) =>
      secteur.name?.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  openAddModal() {
    this.editMode = false;
    this.selectedSecteur = null;
    this.newSecteurName = '';
    this.selectedZoneId = null;
    this.newSecteurChefId = null;
    this.showModal = true;
  }

  openEditModal(secteur: Secteur) {
    this.editMode = true;
    this.selectedSecteur = { ...secteur };
    this.newSecteurName = secteur.name || '';
    this.selectedZoneId = secteur.zone?.idZone || null;
    this.showModal = true;
  }

  openAssignModal(secteur: Secteur) {
    this.selectedSecteur = secteur;
    this.showAssignModal = true;
  }

  closeAssignModal() {
    this.selectedSecteur = null;
    this.selectedChefId = null;
    this.showAssignModal = false;
  }

  saveSecteur() {
    const selectedZone = this.zones.find((z) => z.idZone === this.selectedZoneId);
    if (!selectedZone) {
      alert('Veuillez sélectionner une zone');
      return;
    }
    if (this.editMode && this.selectedSecteur) {
      const updated = {
        ...this.selectedSecteur,
        name: this.newSecteurName,
        zone: selectedZone,
      };
      if (updated.idSecteur !== undefined) {
        this.secteurService.updateSecteur(updated.idSecteur, updated).subscribe({
          next: () => {
            this.closeModal();
            this.loadAllSecteurs();
          },
          error: () => alert('Erreur modification secteur'),
        });
      }
    } else {
      this.secteurService
        .createSecteur({
          name: this.newSecteurName,
          zone: selectedZone,
          chefSecteur: this.newSecteurChefId ? { idUser: this.newSecteurChefId } as User : undefined
        } as Secteur)
        .subscribe({
        next: () => {
          this.closeModal();
            this.loadAllSecteurs();
        },
          error: () => alert('Erreur ajout secteur'),
      });
    }
  }

  deleteSecteur(secteur: Secteur) {
    if (confirm('Supprimer ce secteur ?')) {
      if (secteur.idSecteur !== undefined) {
        this.secteurService.deleteSecteur(secteur.idSecteur).subscribe({
          next: () => {
            this.loadAllSecteurs();
          },
          error: () => alert('Erreur suppression secteur'),
        });
      }
    }
  }

  closeModal() {
    this.selectedSecteur = null;
    this.newSecteurName = '';
    this.editMode = false;
    this.showModal = false;
    this.newSecteurChefId = null;
  }
}
