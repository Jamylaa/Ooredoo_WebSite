import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { RegisterComponent } from './register/register.component';
import { ForgotPasswordComponent } from './forgot-password/forgot-password.component';
import { ResetPasswordComponent } from './reset-password/reset-password.component';
import { ForfaitsComponent } from './back-office/forfaits/forfaits.component';
import { ContactComponent } from './front-office/contact/contact.component';
import { ShopOoredooComponent } from './shop-ooredoo/shop-ooredoo.component';
import { AdminAuthGuard } from './services/admin-auth.guard';

const routes: Routes = [
  { path: 'back-office', loadChildren: () => import('./back-office/back-office.module').then(m => m.BackOfficeModule) },
  { path: 'front-office', loadChildren: () => import('./front-office/front-office.module').then(m => m.FrontOfficeModule) },
  { path: 'shop', component: ShopOoredooComponent },
  { path: 'contact', component: ContactComponent },
  { path:'login', component:LoginComponent},
  { path:'register', component:RegisterComponent, canActivate: [AdminAuthGuard]},
  { path: 'forgot-password', component: ForgotPasswordComponent },
  { path: 'reset-password', component: ResetPasswordComponent },
  { path: '', redirectTo: '/front-office', pathMatch: 'full' }

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
