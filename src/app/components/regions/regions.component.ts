import { Component, OnInit } from '@angular/core';
import { RegionService } from 'src/app/back-office/services/region.service';
import { Region } from 'src/app/models/region';
import { User } from 'src/app/models/user';
import { UserServiceService } from 'src/app/services/userService.service';

@Component({
  selector: 'app-regions',
  templateUrl: './regions.component.html',
  styleUrls: ['./regions.component.css']
})
export class RegionsComponentsComponent implements OnInit {
  regions: Region[] = [];
  users: User[] = [];
  chefRegions: User[] = [];
  searchTerm = '';
  editMode = false;
  selectedRegion: Region | null = null;
  newRegionName = '';
  newRegionChefId: number | null = null;
  showModal = false;
  showAssignModal = false;
  selectedChefId: number | null = null;

  constructor(private regionService: RegionService, private userService: UserServiceService) {}

  ngOnInit(): void {
    this.loadRegions();
    this.loadUsers();
  }

  loadRegions() {
    this.regionService.getAllRegions().subscribe({
      next: (regions) => this.regions = regions,
    //  error: () => alert('Erreur chargement régions')
    });
  }
  loadUsers() {
    this.userService.getUsersByRole('CHEF_REGION').subscribe({
      next: (users) => {
        console.log('Chefs de région chargés:', users);
        this.chefRegions = users;
      },
      error: (err) => {
        console.error('Erreur chargement des chefs de région:', err);
        alert('Erreur chargement des chefs de région');
      }
    });
  }

  // Charger les régions d'un chef
  loadRegionsByChef(idUser: number) {
    this.regionService.getByChef(idUser).subscribe({
      next: (regions) => this.regions = regions,
      error: () => alert('Erreur chargement régions du chef')
    });
  }

  // Assigner un chef à une région
  assignChefToRegion() {
    if (this.selectedRegion && this.selectedChefId) {
      this.regionService.assignChefToRegion(this.selectedRegion.idRegion!, this.selectedChefId).subscribe({
      next: () => {
        alert('Chef assigné avec succès');
        this.loadRegions();
          this.closeAssignModal();
      },
      error: () => alert('Erreur lors de l\'assignation du chef')
    });
    }
  }

  // Retirer le chef d'une région
  removeChefFromRegion(idRegion: number) {
    this.regionService.removeChefFromRegion(idRegion).subscribe({
      next: () => {
        alert('Chef retiré avec succès');
        this.loadRegions();
      },
      error: () => alert('Erreur lors du retrait du chef')
    });
  }

  filterRegions(): Region[] {
    return this.regions.filter(region =>
      region.name?.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  openAddModal() {
    this.editMode = false;
    this.selectedRegion = null;
    this.newRegionName = '';
    this.newRegionChefId = null;
    this.showModal = true;
  }
  openAssignModal(region: Region) {
    this.selectedRegion = region;
    this.showAssignModal = true;
  }

  closeAssignModal() {
    this.selectedRegion = null;
    this.selectedChefId = null;
    this.showAssignModal = false;
  }

  openEditModal(region: Region) {
    this.editMode = true;
    this.selectedRegion = { ...region };
    this.newRegionName = region.name || '';
    this.showModal = true;
  }

  saveRegion() {
    if (this.editMode && this.selectedRegion) {
      // Update
      const updated = { ...this.selectedRegion, name: this.newRegionName };
      if (updated.idRegion !== undefined) {
        this.regionService.updateRegion(updated.idRegion, updated).subscribe({
          next: () => {
            this.loadRegions();
            this.closeModal();
          },
          error: () => alert('Erreur modification région')
        });
      }
    } else {
      // Add
      const newRegion: Region = { name: this.newRegionName };
      if (this.newRegionChefId) {
        newRegion.chefRegion = { idUser: this.newRegionChefId } as User;
      }
      this.regionService.createRegion(newRegion).subscribe({
        next: () => {
          this.loadRegions();
          this.closeModal();
        },
        error: () => alert('Erreur ajout région')
      });
    }
  }

  deleteRegion(region: Region) {
    if (confirm('Supprimer cette région ?')) {
      if (region.idRegion !== undefined) {
        this.regionService.deleteRegion(region.idRegion).subscribe({
          next: () => this.loadRegions(),
          error: () => alert('Erreur suppression région')
        });
      }
    }
  }

  closeModal() {
    this.selectedRegion = null;
    this.newRegionName = '';
    this.newRegionChefId = null;
    this.editMode = false;
    this.showModal = false;
  }
}
