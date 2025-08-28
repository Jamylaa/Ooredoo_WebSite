import { Component, OnInit } from '@angular/core';
import { ZoneService } from 'src/app/back-office/services/zone.service';
import { Zone } from 'src/app/models/zone';
import { Region } from 'src/app/models/region';
import { RegionService } from 'src/app/back-office/services/region.service';
import { User } from 'src/app/models/user';
import { UserServiceService } from 'src/app/services/userService.service';

@Component({
  selector: 'app-zones',
  templateUrl: './zones.component.html',
  styleUrls: ['./zones.component.css'],
})
export class ZonesComponent implements OnInit {
  zones: Zone[] = [];
  searchTerm = '';
  editMode = false;
  selectedZone: Zone | null = null;
  newZoneName = '';
  showModal = false;
  regions: Region[] = [];
  users: User[] = [];
  chefZones: User[] = [];
  selectedRegionId: number | null = null;
  selectedChefId: number | null = null;
  newZoneChefId: number | null = null;
  showAssignModal = false;

  constructor(
    private zoneService: ZoneService,
    private regionService: RegionService,
    private userService: UserServiceService
  ) {}

  ngOnInit(): void {
    this.loadAllZones();
    this.loadRegions();
    this.loadUsers();
  }

  loadAllZones() {
    this.zoneService.getZones().subscribe({
      next: (zones) => (this.zones = zones),
     // error: () => alert('Erreur chargement de toutes les zones'),
    });
  }

  loadRegions() {
    this.regionService.getAllRegions().subscribe({
      next: (regions) => (this.regions = regions),
    //  error: () => alert('Erreur chargement régions'),
    });
  }

  loadUsers() {
    this.userService.getUsersByRole('CHEF_ZONE').subscribe({
      next: (users) => {
        console.log('Chefs de zone chargés:', users);
        this.chefZones = users;
      },
      error: (err) => {
        console.error('Erreur chargement des chefs de zone:', err);
        alert('Erreur chargement des chefs de zone');
      },
    });
  }

  loadZonesByRegion(idRegion: number) {
    this.zoneService.getByRegion_IdRegion(idRegion).subscribe({
      next: (zones) => (this.zones = zones),
      error: () => alert('Erreur chargement zones'),
    });
  }

  loadZonesByChef(idUser: number) {
    this.zoneService.getByChef(idUser).subscribe({
      next: (zones) => (this.zones = zones),
      error: () => alert('Erreur chargement zones du chef'),
    });
  }

  assignChefZone() {
    if (this.selectedZone && this.selectedChefId) {
      this.zoneService
        .assignChefZone(this.selectedZone.idZone!, this.selectedChefId)
        .subscribe({
      next: () => {
        alert('Chef assigné avec succès');
            this.loadAllZones();
            this.closeAssignModal();
      },
          error: () => alert("Erreur lors de l'assignation du chef"),
    });
    }
  }

  removeChefZone(idZone: number) {
    if (confirm('Retirer le chef de cette zone ?')) {
    this.zoneService.removeChefZone(idZone).subscribe({
      next: () => {
        alert('Chef retiré avec succès');
          this.loadAllZones();
      },
        error: () => alert('Erreur lors du retrait du chef'),
    });
    }
  }

  filterZones(): Zone[] {
    return this.zones.filter((zone) =>
      zone.name?.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  openAddModal() {
    this.editMode = false;
    this.selectedZone = null;
    this.newZoneName = '';
    this.selectedRegionId = null;
    this.newZoneChefId = null;
    this.showModal = true;
  }

  openEditModal(zone: Zone) {
    this.editMode = true;
    this.selectedZone = { ...zone };
    this.newZoneName = zone.name || '';
    this.selectedRegionId = zone.region?.idRegion || null;
    this.showModal = true;
  }

  openAssignModal(zone: Zone) {
    this.selectedZone = zone;
    this.showAssignModal = true;
  }

  closeAssignModal() {
    this.selectedZone = null;
    this.selectedChefId = null;
    this.showAssignModal = false;
  }

  saveZone() {
    const selectedRegion = this.regions.find(
      (r) => r.idRegion === this.selectedRegionId
    );
    if (!selectedRegion) {
      alert('Veuillez sélectionner une région');
      return;
    }
    if (this.editMode && this.selectedZone) {
      const updated = {
        ...this.selectedZone,
        name: this.newZoneName,
        region: selectedRegion,
      };
      if (updated.idZone !== undefined) {
        this.zoneService.updateZone(updated.idZone, updated).subscribe({
          next: () => {
            this.closeModal();
            this.loadAllZones();
          },
          error: () => alert('Erreur modification zone'),
        });
      }
    } else {
      this.zoneService
        .createZone({
          name: this.newZoneName,
          region: selectedRegion,
          chefZone: this.newZoneChefId ? { idUser: this.newZoneChefId } as User : undefined
        } as Zone)
        .subscribe({
        next: () => {
          this.closeModal();
            this.loadAllZones();
        },
          error: () => alert('Erreur ajout zone'),
      });
    }
  }

  deleteZone(zone: Zone) {
    if (confirm('Supprimer cette zone ?')) {
      if (zone.idZone !== undefined) {
        this.zoneService.deleteZone(zone.idZone).subscribe({
          next: () => {
            this.loadAllZones();
          },
          error: () => alert('Erreur suppression zone'),
        });
      }
    }
  }

  closeModal() {
    this.selectedZone = null;
    this.newZoneName = '';
    this.editMode = false;
    this.showModal = false;
    this.newZoneChefId = null;
  }
}