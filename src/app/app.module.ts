import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { RouterModule } from '@angular/router';
import { FrontOfficeModule } from './front-office/front-office.module';
import { ButtonModule } from 'primeng/button';     
import { LoginComponent } from './login/login.component';
import { RegisterComponent } from './register/register.component';      
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { BackOfficeModule } from './back-office/back-office.module';
import { ForgotPasswordComponent } from './forgot-password/forgot-password.component';
import { ResetPasswordComponent } from './reset-password/reset-password.component';
//import { ShopOoredooComponent } from './shop-ooredoo/shop-ooredoo.component';
import { SharedModule } from './shared/shared.module';
import { FieldComponent } from './components/field/field.component';
import { FormulaireComponent } from './components/formulaire/formulaire.component';
import { BandeCommandeComponent } from './components/bande-commande/bande-commande.component';
import { ListFormulairesComponent } from './components/list-formulaires/list-formulaires.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    ForgotPasswordComponent,
    ResetPasswordComponent,
    FieldComponent,
    FormulaireComponent,
    BandeCommandeComponent,
    ListFormulairesComponent,
 
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    RouterModule.forRoot([
      {
        path: 'back-office',
        loadChildren: () => import('./back-office/back-office.module').then(m => m.BackOfficeModule)
      },
      {
        path: 'front-office',
        loadChildren: () => import('./front-office/front-office.module').then(m => m.FrontOfficeModule)
      }
    ]),
    ButtonModule,  
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule,
    SharedModule,
    BrowserAnimationsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
