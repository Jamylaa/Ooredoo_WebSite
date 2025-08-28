import { User } from 'src/app/models/user';
import { AuthenticationService } from 'src/app/services/authentication.service';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { UserServiceService } from 'src/app/services/userService.service';

@Component({
  selector: 'app-edit-profile',
  templateUrl: './edit-profile.component.html',
  styleUrls: ['./edit-profile.component.css'],
})
export class EditProfileComponent implements OnInit {
  user: User = {} as User;
  image: string | null = null;
  currentPass='';
  newPass='';
  confirmPass='';
  errorMsg = '';
  selectedFile: File | null = null;
  constructor(private authservice: AuthenticationService,
    private userservice: UserServiceService,
    private router:Router  ) {}

  ngOnInit() {
    this.authservice.getProfile().subscribe({
      next: (user) => {
        this.user = user;
        console.log(this.user)
      },
      error: () => console.error('Failed to load profile'),
    });
  }

  onFileChange(event:any) {
    this.selectedFile = event.target.files[0];
    this.image = this.selectedFile ? this.selectedFile.name : null;
  }

  onSubmit() {
    if (!this.user?.idUser) {
      console.log('User Id is missing ! ');
      return;
    }

    const formData = new FormData();
    // N'envoie pas idUser ni username
    formData.append('email', this.user?.email || '');
    formData.append('cin', String(this.user?.cin || ''));
    formData.append('address', this.user?.address || '');
    formData.append('firstname', this.user?.firstname || '');
    formData.append('lastname', this.user?.lastname || '');
    // Ajoute dateOfBirth si besoin
     if (this.user?.dateOfBirth) {
       formData.append('dateOfBirth', this.user.dateOfBirth.toString());
     }
    if (this.selectedFile) {
      formData.append('image', this.selectedFile);
    }
  
    this.authservice.updateUser(this.user.idUser,formData).subscribe({
      next: () => {
        this.router.navigate(['/profile']);
      },
      error: (err) => console.error('Update failed', err)
    });
  }
  

  updatePassword() {
    const formData = new FormData();
    formData.append('oldPassword', this.currentPass);
    formData.append('newPassword', this.newPass);
    formData.append('idUser', this.user?.idUser.toString() || '');
    if(this.newPass != this.confirmPass){
      this.errorMsg = 'Passwords do not match';
    }else{
      this.authservice.updatePassword(formData).subscribe({
        next: () => {
        this.router.navigate(['/profile']);
        },
        error: (err) => {
          console.error('Password update failed', err);
          if (err.status == 222) {
            console.log('Old password is incorrect');
            this.errorMsg = 'Old password is incorrect';
          }else if (err.status == 200) { 
            this.router.navigate(['/profile']);
          }
          else {
            this.errorMsg = 'Failed to update password';
          }
        }
      });
    }

  }
test(){ console.log("iam working");}
}