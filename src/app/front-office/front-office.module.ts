import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FrontOfficeRoutingModule } from './front-office-routing.module';
import { FrontOfficeComponent } from './front-office.component';
import { Router, RouterModule } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input'; 
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { CalendarModule, DateAdapter } from 'angular-calendar';
import { adapterFactory } from 'angular-calendar/date-adapters/date-fns';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core'; // Import this
import { NgxPaginationModule } from 'ngx-pagination';
import { SharedModule } from '../shared/shared.module';
import { ShopOoredooComponent } from '../shop-ooredoo/shop-ooredoo.component';
import { OoredooHeaderComponent } from '../shared/ooredoo-header/ooredoo-header.component';
import { HierarchyDisplayComponent } from './hierarchy-display/hierarchy-display.component';
import { RegisterComponent } from '../register/register.component';
import { ContactComponent } from './contact/contact.component';

@NgModule({
  declarations: [FrontOfficeComponent,
     HierarchyDisplayComponent,
      RegisterComponent,
       ContactComponent
       // ShopOoredooComponent retiré
  ],
  imports: [
    ReactiveFormsModule,
    MatDatepickerModule,
    FormsModule,
    CommonModule,
    MatDialogModule, 
    MatButtonModule, 
     MatSnackBarModule,
    MatFormFieldModule, 
    MatNativeDateModule,
    MatInputModule, 
    RouterModule,
    FrontOfficeRoutingModule,
    CalendarModule.forRoot({
      provide: DateAdapter,
      useFactory: adapterFactory,
    }),
    FormsModule,
    NgxPaginationModule,
    ReactiveFormsModule,
    SharedModule
  ],
  exports: [FrontOfficeComponent]
})
export class FrontOfficeModule { }
// MatSnackBarModule,
    // ToastrModule.forRoot({
    //   timeOut: 5000, // Duration in milliseconds
    //   positionClass: 'toast-top-right',// Position of the toast
    //   preventDuplicates: true,
    //   progressBar: true, // Show a progress bar
    //   closeButton: true, // Show a close button
    //   toastClass: 'ngx-toastr', // Default class
    //   titleClass: 'toast-title', // Class for the title
    //   messageClass: 'toast-message', // Class for the message
    //   tapToDismiss: true, // Dismiss on click
    //   enableHtml: true, // Allow HTML in the message
    // }),