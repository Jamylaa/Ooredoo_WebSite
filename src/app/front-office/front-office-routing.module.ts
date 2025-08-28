import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { FrontOfficeComponent } from './front-office.component';
import { LoginComponent } from '../login/login.component';
import { RegisterComponent } from '../register/register.component';
import { ShopOoredooComponent } from '../shop-ooredoo/shop-ooredoo.component';
import { HierarchyDisplayComponent } from './hierarchy-display/hierarchy-display.component';
import { ForgotPasswordComponent } from '../forgot-password/forgot-password.component';
import { ForfaitsComponent } from '../back-office/forfaits/forfaits.component';
import { ProfileComponent } from '../back-office/profile/profile.component';
import { ContactComponent } from './contact/contact.component';

const routes: Routes = [
  {
    path: '',
    component: FrontOfficeComponent,
    children: [ 
      { path: '', redirectTo: 'shop', pathMatch: 'full' }, 
      { path: 'login' , component: LoginComponent},
      { path: 'profile', component: ProfileComponent },
      //{ path: 'shop', component: ShopOoredooComponent },
      { path: 'password', component: ForgotPasswordComponent },
      { path: 'hierarchy', component: HierarchyDisplayComponent },
      { path: 'forfaits', component: ForfaitsComponent },
     // { path: 'contact', component: ContactComponent },
      //{path: ''},
    ]
  },
  { path: 'register', component: RegisterComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class FrontOfficeRoutingModule { }
