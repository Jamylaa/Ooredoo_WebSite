 import { Component, OnInit } from '@angular/core';
import { AuthenticationService } from '../services/authentication.service';
import { User } from '../models/user';

@Component({
  selector: 'app-back-office',
  templateUrl: './back-office.component.html',
  styleUrls: ['./back-office.component.css']
})
export class BackOfficeComponent implements OnInit {

  user: User | null = null;
  image: string | null = null;

  constructor(private authService: AuthenticationService) {}

  ngOnInit(): void {
    this.authService.getProfile().subscribe({
      next: (user) => {
        this.user = user;
        this.loadImage();
      },
      error: () => console.error('Échec du chargement du profil')
    });
  }

  loadImage(): void {
    this.authService.getProfileImage().subscribe({
      next: (blob) => {
        const reader = new FileReader();
        reader.onload = () => {
          this.image = reader.result as string;
        };
        reader.readAsDataURL(blob);
      },
      error: () => {
        console.error('Échec du chargement de l’image de profil');
        this.image = 'assets/img/users/default.png';
      }
    });
  }

  logout(): void {   this.authService.logout(); }

}