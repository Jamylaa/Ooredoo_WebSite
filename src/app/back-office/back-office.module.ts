import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BackOfficeRoutingModule } from './back-office-routing.module';
import { BackOfficeComponent } from './back-office.component';
import { RouterModule } from '@angular/router';
import { PaiementComponent } from './paiement/paiement.component';
import { HttpClientModule } from '@angular/common/http';
import { ReactiveFormsModule } from '@angular/forms';
import { NgChartsModule } from 'ng2-charts';
import { ChartModule } from 'primeng/chart';
import { AddPaiementComponent } from './paiement/add-paiement/add-paiement.component';
import { PaypalPaymentComponent } from './paiement/paypal-payment/paypal-payment.component';
import { SuccessPageComponent } from './paiement/paypal-payment/success-page/success-page.component';
import { CancelPageComponent } from './paiement/paypal-payment/cancel-page/cancel-page.component';
import { ProfileComponent } from './profile/profile.component';
import { EditProfileComponent } from './profile/edit-profile/edit-profile.component';
import { UtilisateursComponent } from './utilisateurs/utilisateurs.component';
import { EntreprisesComponent } from './entreprises/entreprises.component';
import { PartnersComponent } from './partners/partners.component';
import { AnnouncementsComponent } from './announcements/announcements.component';
import { ForfaitsComponent } from './forfaits/forfaits.component';
import { SharedModule } from '../shared/shared.module';
import { HierarchyComponent } from './hierarchy/hierarchy.component';
import { FormBuilderComponent } from './dynamic-forms/form-builder/form-builder.component';
import { FormRendererComponent } from './dynamic-forms/form-renderer/form-renderer.component';
import { BandeCommandeCreateComponent } from './dynamic-forms/bande-commande-create/bande-commande-create.component';
import { ToastrModule } from 'ngx-toastr';
import { ShopOoredooComponent } from '../shop-ooredoo/shop-ooredoo.component';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatInputModule } from '@angular/material/input';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
 import { MatFormFieldModule } from '@angular/material/form-field';
import { MatOptionModule } from '@angular/material/core';
 @NgModule({
  declarations: [
    BackOfficeComponent,
    PaiementComponent,
    AddPaiementComponent,
    PaypalPaymentComponent,
    SuccessPageComponent,
    CancelPageComponent,
    ProfileComponent,
    EditProfileComponent,
    UtilisateursComponent,
    EntreprisesComponent,
    PartnersComponent,
    AnnouncementsComponent,
    ForfaitsComponent,
    HierarchyComponent,
    FormBuilderComponent,
    FormRendererComponent,
    BandeCommandeCreateComponent,
  ],
  imports: [
    MatAutocompleteModule,
       MatInputModule,
       MatFormFieldModule,
       MatOptionModule,
      FormsModule,
      CommonModule,
      ToastrModule.forRoot({
      positionClass: 'toast-bottom-right',
      closeButton: true,
      timeOut: 3000
    }),
    CommonModule,
    /*RouterModule.forChild([
      {
        path: '',
        component: BackOfficeComponent
      }
    ]),*/
    RouterModule,
    BackOfficeRoutingModule,
    HttpClientModule,
    ReactiveFormsModule,
    NgChartsModule,
    ChartModule,
    SharedModule
  ],
  exports: [BackOfficeComponent,ShopOoredooComponent]
})
export class BackOfficeModule { }
