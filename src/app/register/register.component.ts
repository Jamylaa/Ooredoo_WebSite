import { Component, ViewChild, ElementRef, AfterViewInit, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { NgForm } from '@angular/forms';
import { AuthenticationService } from '../services/authentication.service';
import { RegionService } from '../back-office/services/region.service';
import { ZoneService } from '../back-office/services/zone.service';
import { SecteurService } from '../back-office/services/secteur.service';
import { PosService } from '../back-office/services/pos.service';
import { Region } from '../models/region';
import { Zone } from '../models/zone';
import { Secteur } from '../models/secteur';
import { Pos } from '../models/pos';
import { UserServiceService } from '../services/userService.service';
import { ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css'],
})
export class RegisterComponent implements AfterViewInit, OnInit {
  // Champs utilisateur
  username = '';
  password = '';
  firstName = '';
  lastName = '';
  cin = '';
  address = '';
  email = '';
  companyName = '';
  msg = '';

  // Image upload ou photo
  image: string | File | null = null;
  imagePreview: string | null = null;

  // Rôles disponibles
  allRoles = [
    { idRole: 1, name: 'ADMIN' },
    { idRole: 4, name: 'CHEF_REGION' },
    { idRole: 5, name: 'CHEF_ZONE' },
    { idRole: 6, name: 'CHEF_SECTEUR' },
    { idRole: 7, name: 'CHEF_POS' },
    { idRole: 2, name: 'PARTNER' },
    { idRole: 3, name: 'HR' },
    {idRole: 8,name:'visitor'}
  ];
  selectedRoleId: number | null = null;

  availableRegions: Region[] = [];
  availableZones: Zone[] = [];
  availableSecteurs: Secteur[] = [];
  availablePoS: Pos[] = [];

  selectedRegion: string | number = '';
  selectedZone: string | number = '';
  selectedSecteur: string | number = '';
  selectedPoS: string | number = '';

  // Ajout dynamique
  newRegionName = '';
  newZoneName = '';
  newSecteurName = '';
  newPoSName = '';

  // Caméra
  @ViewChild('video') videoElement!: ElementRef<HTMLVideoElement>;
  @ViewChild('canvas') canvasElement!: ElementRef<HTMLCanvasElement>;
  isCameraOpen = false;
  capturedPhoto: string | null = null;
  stream: MediaStream | null = null;

  constructor(
    private userService: UserServiceService,
    private authService: AuthenticationService,
    private router: Router,
    private regionService: RegionService,
    private zoneService: ZoneService,
    private secteurService: SecteurService,
    private posService: PosService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.regionService.getAllRegions().subscribe({
      next: regions => this.availableRegions = regions,
      error: () => this.msg = 'Erreur lors du chargement des régions'
    });
  }

  ngAfterViewInit() {}

  get selectedRoleName(): string {
    const role = this.allRoles.find(r => r.idRole === this.selectedRoleId);
    return role ? role.name : '';
  }

  onRoleChange() {
    this.resetSelections();

    this.regionService.getAllRegions().subscribe({
      next: regions => this.availableRegions = regions,
      error: () => this.msg = 'Erreur lors du chargement des régions'
    });

    this.cdr.detectChanges(); // Pour éviter ExpressionChangedAfterItHasBeenCheckedError

    this.availableZones = [];
    this.availableSecteurs = [];
    this.availablePoS = [];
    this.companyName = '';
    this.msg = '';
  }

  onRegionChange() {
    this.selectedZone = '';
    this.selectedSecteur = '';
    this.selectedPoS = '';
    this.availableZones = [];
    this.availableSecteurs = [];
    this.availablePoS = [];

    if (this.selectedRegion) {
      this.zoneService.getByRegion_IdRegion(Number(this.selectedRegion)).subscribe({
        next: zones => this.availableZones = zones,
        error: () => this.msg = 'Erreur lors du chargement des zones'
      });
    }
  }

  onZoneChange() {
    this.selectedSecteur = '';
    this.selectedPoS = '';
    this.availableSecteurs = [];
    this.availablePoS = [];

    if (this.selectedZone) {
      this.secteurService.getSecteursByZone_IdZone(Number(this.selectedZone)).subscribe({
        next: secteurs => this.availableSecteurs = secteurs,
        error: () => this.msg = 'Erreur lors du chargement des secteurs'
      });
    }
  }

  onSecteurChange() {
    this.selectedPoS = '';
    this.availablePoS = [];

    if (this.selectedSecteur) {
      this.posService.getPosBySecteur_IdSecteur(Number(this.selectedSecteur)).subscribe({
        next: pos => this.availablePoS = pos,
        error: () => this.msg = 'Erreur lors du chargement des POS'
      });
    }
  }

  onFileChange(event: any) {
    if (event.target.files && event.target.files.length > 0) {
      const file = event.target.files[0];
      this.closeCamera();
      const reader = new FileReader();
      reader.onload = (e) => {
        this.image = e.target?.result as string;
        this.imagePreview = this.image;
        this.capturedPhoto = null;
      };
      reader.readAsDataURL(file);
    } else {
      this.image = null;
      this.imagePreview = null;
    }
  }

  async startCamera() {
    try {
      this.isCameraOpen = true;
      this.image = null;
      this.imagePreview = null;
      this.capturedPhoto = null;
      this.stream = await navigator.mediaDevices.getUserMedia({ video: true });
      this.videoElement.nativeElement.srcObject = this.stream;
      await this.videoElement.nativeElement.play();
    } catch {
      this.msg = 'Accès caméra refusé';
      this.isCameraOpen = false;
    }
  }

  capturePhoto() {
    const video = this.videoElement.nativeElement;
    const canvas = this.canvasElement.nativeElement;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      this.capturedPhoto = canvas.toDataURL('image/jpeg');
    }
  }

  confirmPhoto() {
    if (this.capturedPhoto) {
      this.image = this.capturedPhoto;
      this.imagePreview = this.capturedPhoto;
      this.closeCamera();
    }
  }

  closeCamera() {
    if (this.stream) {
      this.stream.getTracks().forEach(track => track.stop());
      this.stream = null;
    }
    this.isCameraOpen = false;
  }

  async dataURLtoFile(dataUrl: string, filename: string): Promise<File> {
    const res = await fetch(dataUrl);
    const blob = await res.blob();
    return new File([blob], filename, { type: 'image/jpeg' });
  }

  async onSubmit() {
    this.msg = '';

    if (!this.selectedRoleId) {
      this.msg = 'Veuillez sélectionner un rôle.';
      return;
    }

    const selectedRoleObj = this.allRoles.find(r => r.idRole === this.selectedRoleId);
    if (!selectedRoleObj) {
      this.msg = 'Rôle sélectionné invalide.';
      return;
    }

    const formData = new FormData();
    formData.append('username', this.username);
    formData.append('email', this.email);
    formData.append('password', this.password);
    formData.append('firstname', this.firstName);
    formData.append('lastname', this.lastName);
    formData.append('cin', this.cin);
    formData.append('address', this.address);
    formData.append('role', selectedRoleObj.name);

    if (selectedRoleObj.name === 'PARTNER') {
      formData.append('companyName', this.companyName);
    }

    if (this.selectedRegion) formData.append('region', String(this.selectedRegion));
    if (this.selectedZone) formData.append('zone', String(this.selectedZone));
    if (this.selectedSecteur) formData.append('secteur', String(this.selectedSecteur));
    if (this.selectedPoS) formData.append('pos', String(this.selectedPoS));

    if (this.image && typeof this.image === 'string') {
      const file = await this.dataURLtoFile(this.image, 'photo.jpg');
      formData.append('image', file);
    }

    this.envoyerFormData(formData);
  }

  envoyerFormData(formData: FormData) {
    this.authService.registerFormData(formData).subscribe({
      next: (res) => {
        this.msg = res.message || 'Inscription réussie !';
        setTimeout(() => this.router.navigate(['/login']), 2000);
      },
      error: (err) => {
        this.msg = err.error?.message || 'Erreur lors de l’inscription';
      }
    });
  }

  addRegion() {
    if (!this.newRegionName) return;
    this.regionService.createRegion({ name: this.newRegionName }).subscribe({
      next: (region) => {
        this.availableRegions.push(region);
        this.selectedRegion = region.idRegion!;
        this.newRegionName = '';
      },
      error: () => this.msg = 'Erreur lors de l’ajout de la région'
    });
  }

  addZone() {
  if (!this.newZoneName || !this.selectedRegion) return;
  const regionObj: Region = { idRegion: Number(this.selectedRegion), name: '' };
  this.zoneService.createZone({ name: this.newZoneName, region: regionObj }).subscribe({
    next: (zone) => {
      this.availableZones.push(zone);
      this.selectedZone = zone.idZone!;
      this.newZoneName = '';
    },
    error: (err) => {
      const errorMsg = err.error || 'Erreur lors de l’ajout de la zone';
      this.msg = errorMsg;
    }
  });
}

  addSecteur() {
    if (!this.newSecteurName || !this.selectedZone) return;
    const zoneObj: Zone = { idZone: Number(this.selectedZone), name: '', region: undefined };
    this.secteurService.createSecteur({ name: this.newSecteurName, zone: zoneObj }).subscribe({
      next: (secteur) => {
        this.availableSecteurs.push(secteur);
        this.selectedSecteur = secteur.idSecteur!;
        this.newSecteurName = '';
      },
      error: () => this.msg = 'Erreur lors de l’ajout du secteur'
    });
  }

  addPoS() {
    if (!this.newPoSName || !this.selectedSecteur) return;
    const secteurObj: Secteur = { idSecteur: Number(this.selectedSecteur), name: '', zone: undefined };
    this.posService.createPoS({ name: this.newPoSName, secteur: secteurObj }).subscribe({
      next: (pos) => {
        this.availablePoS.push(pos);
        this.selectedPoS = pos.idPoS!;
        this.newPoSName = '';
      },
      error: () => this.msg = 'Erreur lors de l’ajout du PoS'
    });
  }

  resetSelections() {
    this.selectedRegion = '';
    this.selectedZone = '';
    this.selectedSecteur = '';
    this.selectedPoS = '';
  }

  resetForm(form: NgForm) {
    form.resetForm();
    this.username = '';
    this.password = '';
    this.firstName = '';
    this.lastName = '';
    this.cin = '';
    this.address = '';
    this.email = '';
    this.companyName = '';
    this.selectedRoleId = null;
    this.resetSelections();
    this.availableZones = [];
    this.availableSecteurs = [];
    this.availablePoS = [];
    this.msg = '';
    this.image = null;
    this.imagePreview = null;
    this.capturedPhoto = null;
    this.closeCamera();
  }
}