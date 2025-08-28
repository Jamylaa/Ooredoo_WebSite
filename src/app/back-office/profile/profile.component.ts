import { Component, OnInit } from '@angular/core';
import { User } from 'src/app/models/user';
import { AuthenticationService } from 'src/app/services/authentication.service';
import { DomSanitizer, SafeUrl } from '@angular/platform-browser';
import { Router } from '@angular/router';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {

  user: User | null = null;
 // image: string | null = null;
 profileImageUrl: SafeUrl | string = 'assets/img/users/default.jpg.png';

  constructor(private authService: AuthenticationService,
     private sanitizer: DomSanitizer,
     private router: Router) {}

  ngOnInit() {
    this.loadProfileImage();
  this.authService.getProfile().subscribe({
    next: (user) => {
      console.log("Profile User reçu:", user);
      this.user = user;
 
      console.log("firstname:", user.firstname);
      console.log("lastname:", user.lastname);
      console.log("cin:", user.cin);
    },
    error: () => console.error('Failed to load profile')
  });
}
loadProfileImage() {
  this.authService.getProfileImage().subscribe({
    next: (blob: Blob) => {
      const objectURL = URL.createObjectURL(blob);
      this.profileImageUrl = this.sanitizer.bypassSecurityTrustUrl(objectURL);
    },
    error: () => {
      this.profileImageUrl = 'assets/img/users/default.jpg.png';
    }
  });
}
 goSettings() { this.router.navigate(['/edit-profile']); }
  // goLogin() {
  //   this.router.navigate(['/login']);
  // }

  logout() { this.authService.logout(); }
  getProfileImage(): string {
    if (this.user && this.user.image) {
      // Remplace l'URL par celle de ton backend si besoin
      return 'http://localhost:8061/uploads/' + this.user.image;
    }
    // Image par défaut si pas d'image utilisateur
    return 'assets/img/users/default.jpg.png';
  }
}