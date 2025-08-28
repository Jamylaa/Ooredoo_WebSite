import { Component, OnInit } from '@angular/core';
import { PosService } from 'src/app/back-office/services/pos.service';
import { Pos } from 'src/app/models/pos';
import { Secteur } from 'src/app/models/secteur';
import { SecteurService } from 'src/app/back-office/services/secteur.service';
import { User } from 'src/app/models/user';
import { UserServiceService } from 'src/app/services/userService.service';

@Component({
  selector: 'app-pos',
  templateUrl: './pos.component.html',
  styleUrls: ['./pos.component.css'],
})
export class POSComponent implements OnInit {
  posList: Pos[] = [];
  searchTerm = '';
  editMode = false;
  selectedPos: Pos | null = null;
  newPosName = '';
  secteurs: Secteur[] = [];
  users: User[] = [];
  chefPOS: User[] = [];
  selectedSecteurId: number | null = null;
  showModal = false;
  selectedChefId: number | null = null;
  newPosChefId: number | null = null;
  showAssignModal = false;

  constructor(
    private posService: PosService,
    private secteurService: SecteurService,
    private userService: UserServiceService
  ) {}

  ngOnInit(): void {
    this.loadPos();
    this.loadSecteurs();
    this.loadUsers();
  }

  loadPos() {
    this.posService.getAllPos().subscribe({
      next: (posList) => (this.posList = posList),
     // error: () => alert('Erreur chargement POS'),
    });
  }

  loadSecteurs() {
    this.secteurService.getSecteurs().subscribe({
      next: (secteurs) => (this.secteurs = secteurs),
     // error: () => alert('Erreur chargement secteurs'),
    });
  }

  loadUsers() {
    this.userService.getUsersByRole('CHEF_POS').subscribe({
      next: (users) => {
        console.log('Chefs de POS chargés:', users);
        this.chefPOS = users;
      },
      error: (err) => {
        console.error('Erreur chargement des chefs de POS:', err);
        alert('Erreur chargement des chefs de POS');
      },
    });
  }

  assignChefPoS() {
    if (this.selectedPos && this.selectedChefId) {
      this.posService
        .assignChefPoS(this.selectedPos.idPoS!, this.selectedChefId)
        .subscribe({
          next: () => {
            alert('Chef assigné avec succès');
            this.loadPos();
            this.closeAssignModal();
          },
          error: () => alert("Erreur lors de l'assignation du chef"),
        });
    }
  }

  removeChefPoS(idPoS: number) {
    if (confirm('Retirer le chef de ce POS ?')) {
      this.posService.removeChefPoS(idPoS).subscribe({
        next: () => {
          alert('Chef retiré avec succès');
          this.loadPos();
        },
        error: () => alert('Erreur lors du retrait du chef'),
      });
    }
  }

  filterPos(): Pos[] {
    return this.posList.filter((pos) =>
      pos.name?.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  openAddModal() {
    this.editMode = false;
    this.selectedPos = null;
    this.newPosName = '';
    this.selectedSecteurId = null;
    this.newPosChefId = null;
    this.showModal = true;
  }

  openEditModal(pos: Pos) {
    this.editMode = true;
    this.selectedPos = { ...pos };
    this.newPosName = pos.name || '';
    this.selectedSecteurId = pos.secteur?.idSecteur || null;
    this.showModal = true;
  }

  openAssignModal(pos: Pos) {
    this.selectedPos = pos;
    this.showAssignModal = true;
  }

  closeAssignModal() {
    this.selectedPos = null;
    this.selectedChefId = null;
    this.showAssignModal = false;
  }

  savePos() {
    const selectedSecteur = this.secteurs.find(
      (s) => s.idSecteur === this.selectedSecteurId
    );
    if (!selectedSecteur) {
      alert('Veuillez sélectionner un secteur');
      return;
    }
    if (this.editMode && this.selectedPos) {
      const updated = {
        ...this.selectedPos,
        name: this.newPosName,
        secteur: { idSecteur: selectedSecteur.idSecteur },
      };
      if (updated.idPoS !== undefined) {
        this.posService.updatePoS(updated.idPoS, updated).subscribe({
          next: () => {
            this.loadPos();
            this.closeModal();
          },
          error: () => alert('Erreur modification POS'),
        });
      }
    } else {
      this.posService
        .createPoS({
          name: this.newPosName,
          secteur: { idSecteur: selectedSecteur.idSecteur },
          chefPoS: this.newPosChefId ? { idUser: this.newPosChefId } as User : undefined
        } as Pos)
        .subscribe({
        next: () => {
          this.loadPos();
          this.closeModal();
        },
          error: () => alert('Erreur ajout POS'),
      });
    }
  }

  deletePos(pos: Pos) {
    if (confirm('Supprimer ce POS ?')) {
      if (pos.idPoS !== undefined) {
        this.posService.deletePoS(pos.idPoS).subscribe({
          next: () => this.loadPos(),
          error: () => alert('Erreur suppression POS'),
        });
      }
    }
  }

  closeModal() {
    this.selectedPos = null;
    this.newPosName = '';
    this.editMode = false;
    this.selectedSecteurId = null;
    this.newPosChefId = null;
    this.showModal = false;
  }
}
