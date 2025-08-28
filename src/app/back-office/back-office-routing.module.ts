import { PaypalPaymentComponent } from './paiement/paypal-payment/paypal-payment.component';
import { NgModule, Component } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PaiementComponent } from './paiement/paiement.component';
import { BackOfficeComponent } from './back-office.component';
import { AddPaiementComponent } from './paiement/add-paiement/add-paiement.component';
import { SuccessPageComponent } from './paiement/paypal-payment/success-page/success-page.component';
import { ProfileComponent } from './profile/profile.component';
import { EditProfileComponent } from './profile/edit-profile/edit-profile.component';
import { UtilisateursComponent } from './utilisateurs/utilisateurs.component';
import { EntreprisesComponent } from './entreprises/entreprises.component';
import { PartnersComponent } from './partners/partners.component';
import { AnnouncementsComponent } from './announcements/announcements.component';
import { ForfaitsComponent } from './forfaits/forfaits.component';
import { HierarchyComponent } from './hierarchy/hierarchy.component';
import { FormBuilderComponent } from './dynamic-forms/form-builder/form-builder.component';
import { BandeCommandeCreateComponent } from './dynamic-forms/bande-commande-create/bande-commande-create.component';
import { HierarchyDisplayComponent } from '../front-office/hierarchy-display/hierarchy-display.component';
import { FieldComponent } from '../components/field/field.component';
import { FormulaireComponent } from '../components/formulaire/formulaire.component';
import { BandeCommandeComponent } from '../components/bande-commande/bande-commande.component';
import { AdminAuthGuard } from '../services/admin-auth.guard';
import { RegionsComponentsComponent } from '../components/regions/regions.component';
import { SecteursComponent } from '../components/secteurs/secteurs.component';
import { ZonesComponent } from '../components/zones/zones.component';
import { POSComponent } from '../components/pos/pos.component';
 
const routes: Routes = [
  {
    path: '',
    component: BackOfficeComponent,
    canActivate: [AdminAuthGuard],
    children: [
      { path: '', redirectTo: 'profile', pathMatch: 'full' },
    //{ path: 'paiement', component: PaiementComponent },
    //{ path: 'bande-commande/create', component: BandeCommandeCreateComponent },
    //{ path: 'add-paiement', component: AddPaiementComponent },
    //{ path: 'payer', component: PaypalPaymentComponent },
    //{ path: 'success', component: SuccessPageComponent },
      
      { 
        path: 'profile', 
        children: [
          { path: '', component: ProfileComponent },
          { path: 'edit-profile', component: EditProfileComponent }
        ]
      },
      { path: 'utilisateurs', component: UtilisateursComponent },

      // { path: 'announcements', component: AnnouncementsComponent },
      // { path: 'entreprises', component: EntreprisesComponent },
      { path: 'partners', component: PartnersComponent },
      { path: 'forfaits', component: ForfaitsComponent },
      { path: 'hierarchy', component: HierarchyComponent },
      { path: 'display', component: HierarchyDisplayComponent },
      { path: 'form-builder', component: FormBuilderComponent },
     // { path: 'create-bande-commande', component: BandeCommandeCreateComponent },
      
     { path: 'fields', component: FieldComponent },
      { path: 'formulaires', component: FormulaireComponent },
      { path: 'bandes', component: BandeCommandeComponent }, 
      
      { path: 'regions', component: RegionsComponentsComponent},
      { path: 'secteurs', component: SecteursComponent },
      { path: 'zones', component: ZonesComponent },
      { path: 'pos', component: POSComponent },
     // { path: '', Component:}
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class BackOfficeRoutingModule { }
