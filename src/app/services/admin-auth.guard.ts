import { Injectable } from '@angular/core';
import { CanActivate, Router, UrlTree } from '@angular/router';
import { Observable, of } from 'rxjs';
import { AuthenticationService } from './authentication.service';
import { map, catchError } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class AdminAuthGuard implements CanActivate {
  constructor(private authService: AuthenticationService, private router: Router) {}

  canActivate(): Observable<boolean | UrlTree> {
    if (!this.authService.isLoggedIn()) {
      window.alert('Vous devez être connecté en tant qu\'administrateur pour accéder à cette page.');
      return of(this.router.createUrlTree(['/login']));
    }
    return this.authService.getProfile().pipe(
      map(user => {
        if (user && user.role && user.role.name === 'ADMIN') {
          return true;
        } else {
          window.alert('Accès refusé : seuls les administrateurs peuvent accéder à cette page.');
          return this.router.createUrlTree(['/front-office']);
        }
      }),
      catchError(() => {
        window.alert('Erreur d\'authentification. Veuillez vous reconnecter.');
        return of(this.router.createUrlTree(['/login']));
      })
    );
  }
} 