import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthenticationService } from '../../services/authentication.service';
import { User } from '../../models/user';
@Component({
  selector: 'app-ooredoo-header',
  templateUrl: './ooredoo-header.component.html',
  styleUrls: ['./ooredoo-header.component.css']
})
export class OoredooHeaderComponent implements OnInit {
  user: User | null = null;

  constructor(private authService: AuthenticationService,
     private router: Router) {}

  ngOnInit() {
    this.authService.getProfile().subscribe({
      next: (user) => this.user = user,
      error: () => this.user = null
    });
  }
  isActive(url: string): boolean {
    return this.router.url === url; }  
  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
  debugClick(event: Event) { console.log('Lien Contact cliqué !', event); }
  goContact() {this.router.navigate(['/contact']);}
  goShop() { this.router.navigate(['/shop']); }
  goLogin() {this.router.navigate(['/login']); }
}
