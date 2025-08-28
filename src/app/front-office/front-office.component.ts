import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core'; 
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-front-office',
  templateUrl: './front-office.component.html',
  styleUrls: ['./front-office.component.css']
})
export class FrontOfficeComponent implements OnInit, OnDestroy {
 
  idUser = 1; // Replace with actual user ID from authentication service

  private favoritesSubscription: Subscription | undefined;

  constructor(
     private cdr: ChangeDetectorRef
  ) {}
  
  ngOnInit(): void {
    // Initialize component
  }

  ngOnDestroy(): void {
    // Unsubscribe to prevent memory leaks
    if (this.favoritesSubscription) {
      this.favoritesSubscription.unsubscribe();
    }
  }

  // getFavoriteFormations(): Formation[] {
  //   return this.formations.filter(f => this.favorites.includes(f.id));
  // }

  // removeFavorite(formationId: number): void {
  //   console.log(`Removing favorite formation ${formationId}, current favorites:`, this.favorites);
  //   this.formationService.removeFromFavorites(this.userId, formationId).subscribe({
  //     next: () => {
  //       console.log(`Removed formation ${formationId} from favorites`);
  //     },
  //     error: (error) => {
  //       console.error('Error removing favorite:', error);
  //     }
  //   });
  // }
}