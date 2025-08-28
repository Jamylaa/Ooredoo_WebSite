import { Component, OnInit } from '@angular/core';
import { Region } from '../../models/region';
import { Zone } from '../../models/zone';
import { Secteur } from '../../models/secteur';
import { Pos } from '../../models/pos';
import { RegionService } from '../services/region.service';
import { ZoneService } from '../services/zone.service';
import { SecteurService } from '../services/secteur.service';
import { PosService } from '../services/pos.service';
import { AuthenticationService } from '../../services/authentication.service';
import { User } from '../../models/user';
import { UserServiceService } from 'src/app/services/userService.service';

@Component({
  selector: 'app-hierarchy',
  templateUrl: './hierarchy.component.html',
  styleUrls: ['./hierarchy.component.css']
})
export class HierarchyComponent implements OnInit {

  currentUser: User | null = null;
  
  regions: Region[] = [];
  zones: Zone[] = [];
  secteurs: Secteur[] = [];
  posList: Pos[] = [];

  selectedRegion: Region | null = null;
  selectedZone: Zone | null = null;
  selectedSecteur: Secteur | null = null;

  chefRegions: User[] = [];
  chefZones: User[] = [];
  chefSecteurs: User[] = [];
  chefPOSs: User[] = [];

  // Propriétés pour les formulaires d'ajout/édition
  newRegionName = '';
  selectedChefRegionId: number | null = null;
  newZoneName = '';
  selectedChefZoneId: number | null = null;
  newSecteurName = '';
  selectedChefSecteurId: number | null = null;
  newPosName = '';
  selectedChefPOSId: number | null = null;

  // Ajout d'une propriété pour l'email de réception
  email = '';

  successMessage = '';
  errorMessage = '';

  // Pour édition, il faut stocker l'id de l'entité en cours d'édition
  editingRegionId?: number;
  editingZoneId?: number;
  editingSecteurId?: number;
  editingPosId?: number;

  constructor(
    private regionService: RegionService,
    private zoneService: ZoneService,
    private secteurService: SecteurService,
    private posService: PosService,
    private authService: AuthenticationService,
    private userService: UserServiceService
  ) { }

  ngOnInit(): void {
    this.authService.getProfile().subscribe(user => {
      this.currentUser = user;
      this.loadInitialData();
      this.loadChefs();
    });
  }

  loadInitialData(): void {
    if (this.currentUser) {
      const role = this.currentUser.role?.name;

      if (role === 'ADMIN') {
        this.regionService.getAllRegions().subscribe(data => this.regions = data);
      } else if (role === 'chefRegion') {
        this.regionService.getByChef(this.currentUser.idUser).subscribe(data => this.regions = data);
      } else if (role === 'chefZone') {
        this.zoneService.getByChef(this.currentUser.idUser).subscribe(data => this.zones = data);
      } else if (role === 'chefSecteur') {
        this.secteurService.getByChef(this.currentUser.idUser).subscribe(data => this.secteurs = data);
      } else if (role === 'chefPOS') {
        this.posService.getByChef(this.currentUser.idUser).subscribe(data => this.posList = data);
      }
    }
  }

  loadChefs(): void {
    this.userService.getAllUsers().subscribe(users => {
      this.chefRegions = users.filter(u => u.role?.name === 'CHEF_REGION');
      this.userService.getUsersByRole('chefZone').subscribe(users => this.chefZones = users);
      this.userService.getUsersByRole('chefSecteur').subscribe(users => this.chefSecteurs = users);
      this.userService.getUsersByRole('chefPOS').subscribe(users => this.chefPOSs = users);
    });
  }

  onSelectRegion(region: Region): void {
    this.selectedRegion = region;
    this.selectedZone = null;
    this.selectedSecteur = null;
    this.zones = [];
    this.secteurs = [];
    this.posList = [];
    if (region.zones) {
        this.zones = region.zones;
    } else {
        this.zoneService.getByRegion(region.name).subscribe(data => this.zones = data);
    }
  }

  onSelectZone(zone: Zone): void {
    this.selectedZone = zone;
    this.selectedSecteur = null;
    this.secteurs = [];
    this.posList = [];
    if (zone.secteurs) {
        this.secteurs = zone.secteurs;
    } else {
        if (zone.name) {
          this.secteurService.getSecteursByZone(zone.name).subscribe(data => this.secteurs = data);
        } else {
          // Gérer le cas où le nom est absent (afficher une erreur, etc.)
          this.secteurs = [];
        }
    }
  }

  onSelectSecteur(secteur: Secteur): void {
    this.selectedSecteur = secteur;
    this.posList = [];
    if (secteur.posList) {
        this.posList = secteur.posList;
    } else {
        this.posService.getPosBySecteur(secteur.name ?? '').subscribe(data => this.posList = data);
    }
  }

  editRegion(region: Region): void {
    this.newRegionName = region.name;
    this.selectedChefRegionId = region.chefRegion?.idUser || null;
    // Pour édition, il faudrait stocker l'id pour update
    this.editingRegionId = region.idRegion;
  }

  editZone(zone: Zone): void {
    this.newZoneName = zone.name ?? '';
    this.selectedChefZoneId = zone.chefZone?.idUser || null;
    this.editingZoneId = zone.idZone;
  }

  deleteRegion(region: Region) {
  if (region.idRegion === undefined) {
    console.error('ID de région manquant');
    return;
  }
  this.regionService.deleteRegion(region.idRegion).subscribe({
    next: () => {
      // succès, mise à jour de la liste
    },
    error: () => {
      // gestion erreur
    }
  });
}

deleteZone(zone: Zone) {
  if (zone.idZone === undefined) {
    console.error('ID de zone manquant');
    return;
  }
  this.zoneService.deleteZone(zone.idZone).subscribe({ /*...*/ });
}

  editSecteur(secteur: Secteur): void {
    this.newSecteurName = secteur.name ?? '';
    this.selectedChefSecteurId = secteur.chefSecteur?.idUser || null;
    this.editingSecteurId = secteur.idSecteur;
  }

   deleteSecteur(secteur: Secteur) {
  if (secteur.idSecteur === undefined) {
    console.error('ID de secteur manquant');
    return;
  }
  this.secteurService.deleteSecteur(secteur.idSecteur).subscribe({ /*...*/ });
}

deletePoS(pos: Pos) {
  if (pos.idPoS === undefined) {
    console.error('ID de POS manquant');
    return;
  }
  this.posService.deletePoS(pos.idPoS).subscribe({ /*...*/ });
}

  editPos(pos: Pos): void {
    this.newPosName = pos.name;
    this.selectedChefPOSId = pos.chefPOS?.idUser || null;
    this.editingPosId = pos.idPoS;
  }


  // Validation droits : admin ou chef parent
  canEditOrDelete(chef: User | undefined): boolean {
    if (!this.currentUser) return false;
    return this.currentUser.role?.name === 'ADMIN' || this.currentUser.idUser === chef?.idUser;
  }

  // Méthode de validation d'email
  validateEmail(email: string): boolean {
    return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email);
  }

  addOrUpdateRegion(): void {
    if (!this.newRegionName || !this.selectedChefRegionId) return;
    if (!this.email || !this.validateEmail(this.email)) {
      this.errorMessage = 'Veuillez saisir une adresse e-mail valide.';
      return;
    }
    const chef = this.chefRegions.find(u => u.idUser === this.selectedChefRegionId) || null;
    const region: Region = {
      idRegion: this.editingRegionId || 0,
      name: this.newRegionName,
      chefRegion: chef || undefined,
      // Ajoute l'email si le modèle le permet
      email: this.email
    } as any;
    const obs = this.editingRegionId ?
      this.regionService.updateRegion(this.editingRegionId, region) :
      this.regionService.createRegion(region);
    obs.subscribe({
      next: () => {
        this.successMessage = this.editingRegionId ? 'Région modifiée avec succès' : 'Région ajoutée avec succès et envoyée à ' + this.email;
        this.loadInitialData();
        this.newRegionName = '';
        this.selectedChefRegionId = null;
        this.editingRegionId = undefined;
        this.email = '';
      },
      error: () => this.errorMessage = 'Erreur lors de l\'enregistrement de la région'
    });
  }

  addOrUpdateZone(): void {
    if (!this.newZoneName || !this.selectedChefZoneId || !this.selectedRegion) return;
    const chef = this.chefZones.find(u => u.idUser === this.selectedChefZoneId) || null;
    const zone: Zone = {
      idZone: this.editingZoneId || 0,
      name: this.newZoneName,
      region: this.selectedRegion,
      chefZone: chef || undefined
    };
    const obs = this.editingZoneId ?
      this.zoneService.updateZone(this.editingZoneId, zone) :
      this.zoneService.createZone(zone);
    obs.subscribe({
      next: () => {
        this.successMessage = this.editingZoneId ? 'Zone modifiée avec succès' : 'Zone ajoutée avec succès';
        this.onSelectRegion(this.selectedRegion!);
        this.newZoneName = '';
        this.selectedChefZoneId = null;
        this.editingZoneId = undefined;
      },
      error: () => this.errorMessage = 'Erreur lors de l\'enregistrement de la zone'
    });
  }

  addOrUpdateSecteur(): void {
    if (!this.newSecteurName || !this.selectedChefSecteurId || !this.selectedZone) return;
    const chef = this.chefSecteurs.find(u => u.idUser === this.selectedChefSecteurId) || null;
    const secteur: Secteur = {
      idSecteur: this.editingSecteurId || 0,
      name: this.newSecteurName,
      zone: this.selectedZone,
      chefSecteur: chef || undefined
    };
    const obs = this.editingSecteurId ?
      this.secteurService.updateSecteur(this.editingSecteurId, secteur) :
      this.secteurService.createSecteur(secteur);
    obs.subscribe({
      next: () => {
        this.successMessage = this.editingSecteurId ? 'Secteur modifié avec succès' : 'Secteur ajouté avec succès';
        this.onSelectZone(this.selectedZone!);
        this.newSecteurName = '';
        this.selectedChefSecteurId = null;
        this.editingSecteurId = undefined;
      },
      error: () => this.errorMessage = 'Erreur lors de l\'enregistrement du secteur'
    });
  }

  addOrUpdatePos(): void {
    if (!this.newPosName || !this.selectedChefPOSId || !this.selectedSecteur) return;
    const chef = this.chefPOSs.find(u => u.idUser === this.selectedChefPOSId) || null;
    const pos: Pos = {
      idPoS: this.editingPosId || 0,
      name: this.newPosName,
      secteur: this.selectedSecteur,
      chefPOS: chef || undefined
    };
    const obs = this.editingPosId ?
      this.posService.updatePoS(this.editingPosId, pos) :
      this.posService.createPoS(pos);
    obs.subscribe({
      next: () => {
        this.successMessage = this.editingPosId ? 'PoS modifié avec succès' : 'PoS ajouté avec succès';
        this.onSelectSecteur(this.selectedSecteur!);
        this.newPosName = '';
        this.selectedChefPOSId = null;
        this.editingPosId = undefined;
      },
      error: () => this.errorMessage = 'Erreur lors de l\'enregistrement du PoS'
    });
  }
}
