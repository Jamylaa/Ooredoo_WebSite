import { Component, OnInit } from '@angular/core';
import { Forfait } from '../../models/forfait';
import { ShopOoredooService } from 'src/app/services/shop-ooredoo.service';
import { AuthenticationService } from '../../services/authentication.service';
import { User } from '../../models/user';

@Component({
  selector: 'app-forfaits',
  templateUrl: './forfaits.component.html',
  styleUrls: ['./forfaits.component.css']
})
export class ForfaitsComponent implements OnInit {
  forfaits: Forfait[] = [];
  selectedForfait: Forfait | null = null;
  newForfait: Forfait = { nom: '', data: '', prix: '', description: '' };
  showAddForm = false;
  showList = true;
  user: User | null = null;
  isAdmin = false;

  constructor(private shopOoredooService: ShopOoredooService,
     private authService: AuthenticationService) {}

  ngOnInit() {
    this.loadForfaits();
    this.authService.getProfile().subscribe(user => {
      this.user = user;
      if (this.user) {
        this.isAdmin = this.user.role?.name === 'ADMIN';
      }
    });
  }

  loadForfaits() {
    this.shopOoredooService.getForfaits().subscribe((data: Forfait[]) => {
      this.forfaits = data;
    });
  }

  selectForfait(f: Forfait) {
    this.selectedForfait = { ...f };
    this.showAddForm = false;
    this.showList = false;
  }

  addForfait() {
    if (!this.isAdmin) return;
    this.shopOoredooService.addForfait(this.newForfait).subscribe(() => {
      this.loadForfaits();
      this.newForfait = { nom: '', data: '', prix: '', description: '' };
      this.showAddForm = false;
      this.showList = true;
    });
  }

  updateForfait() {
    if (!this.isAdmin || !this.selectedForfait?.idForfait) return;
    this.shopOoredooService.updateForfait(this.selectedForfait.idForfait, this.selectedForfait).subscribe(() => {
      this.loadForfaits();
      this.selectedForfait = null;
      this.showAddForm = false;
      this.showList = true;
    });
  }

  deleteForfait(idForfait: number) {
    if (!this.isAdmin) return;
    this.shopOoredooService.deleteForfait(idForfait).subscribe(() => this.loadForfaits());
  }

  showAdd() {
    this.showAddForm = true;
    this.showList = false;
    this.selectedForfait = null;
  }

  cancelEdit() {
    this.selectedForfait = null;
    this.showAddForm = false;
    this.showList = true;
  }

  trackById(index: number, item: Forfait) {
    return item.idForfait;
  }
}
