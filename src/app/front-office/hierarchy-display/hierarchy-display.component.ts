import { Component, OnInit } from '@angular/core';
import { Region } from 'src/app/models/region';
import { RegionService } from 'src/app/back-office/services/region.service';
import { Zone } from 'src/app/models/zone';
import { Pos } from 'src/app/models/pos';
import { Secteur } from 'src/app/models/secteur';
import { Router } from '@angular/router';
import { PosService } from 'src/app/back-office/services/pos.service';
import { SecteurService } from 'src/app/back-office/services/secteur.service';
import { ZoneService } from 'src/app/back-office/services/zone.service';
import { AuthenticationService } from 'src/app/services/authentication.service';

@Component({
  selector: 'app-hierarchy-display',
  templateUrl: './hierarchy-display.component.html',
  styleUrls: ['./hierarchy-display.component.css']
})
export class HierarchyDisplayComponent implements OnInit {

 // Rôles disponibles
  allRoles = [
    { idRole: 1, name: 'ADMIN' },
    { idRole: 4, name: 'CHEF_REGION' },
    { idRole: 5, name: 'CHEF_ZONE' },
    { idRole: 6, name: 'CHEF_SECTEUR' },
    { idRole: 7, name: 'CHEF_POS' },
    { idRole: 2, name: 'PARTNER' },
    { idRole: 3, name: 'HR' },
  ];
  selectedRoleId: number | null = null;

  availableRegions: Region[] = [
  { idRegion: 1, name: 'Nord'  },
  { idRegion: 2, name: 'Sud'  },
  { idRegion: 3, name: 'Est'  },
  { idRegion: 4, name: 'OUEST'  }];

availableZones: Zone[] = [
   { idZone: 1, name: 'Nord'  },
  { idZone: 2, name: 'Sud'  },
  { idZone: 3, name: 'Est'  },
  { idZone: 4, name: 'OUEST'  } ];
availableSecteurs: Secteur[] = [
   { idSecteur: 1, name: 'Nord'  },
  { idSecteur: 2, name: 'Sud'  },
  { idSecteur: 3, name: 'Est'  },
  { idSecteur: 4, name: 'OUEST'  } ];
availablePoS: Pos[] = [
   { idPoS: 1, name: 'Nord'  },
  { idPoS: 2, name: 'Sud'  },
  { idPoS: 3, name: 'Est'  },
  { idPoS: 4, name: 'OUEST'  } ];


  regions: Region[] = [];
 selectedRegion: Region | null = null;
selectedZone = '';
selectedSecteur = '';
selectedPoS = '';
 constructor(
    private authService: AuthenticationService,
    private router: Router,
    private regionService: RegionService,
    private zoneService: ZoneService,
    private secteurService: SecteurService,
    private posService: PosService
  ) {}

  ngOnInit(): void {
    this.regionService.getAllRegions().subscribe(data => {
      this.regions = data;
    });
  }


selectRegion(region: Region): void {
  this.selectedRegion = this.selectedRegion === region ? null : region;
}

   
}
