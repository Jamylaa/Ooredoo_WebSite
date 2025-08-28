import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OoredooHeaderComponent } from './ooredoo-header/ooredoo-header.component';
import { ForfaitsComponent } from '../back-office/forfaits/forfaits.component';
import { ShopOoredooComponent } from '../shop-ooredoo/shop-ooredoo.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RegionsComponentsComponent } from '../components/regions/regions.component';
import { POSComponent } from '../components/pos/pos.component';
import { ZonesComponent } from '../components/zones/zones.component';
import { SecteursComponent } from '../components/secteurs/secteurs.component';

@NgModule({
  declarations: [OoredooHeaderComponent,
    ShopOoredooComponent,
    RegionsComponentsComponent,
    POSComponent,
    ZonesComponent,
    SecteursComponent
  ],
  imports: [CommonModule,
    FormsModule,
    ReactiveFormsModule
  ],
  exports: [ OoredooHeaderComponent, 
    ShopOoredooComponent,
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RegionsComponentsComponent,
    POSComponent,
    ZonesComponent,
    SecteursComponent
  ]
})
export class SharedModule {} 