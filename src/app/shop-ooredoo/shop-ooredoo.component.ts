import { Component, OnInit ,Injector} from '@angular/core';
import { Forfait } from '../models/forfait';
import { ShopOoredooService } from '../services/shop-ooredoo.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-shop-ooredoo',
  templateUrl: './shop-ooredoo.component.html',
  styleUrls: ['./shop-ooredoo.component.css']
})
export class ShopOoredooComponent implements OnInit {
  forfaits: Forfait[] = [];

  constructor(
    private shopOoredooService: ShopOoredooService, 
    private router: Router) {}

  ngOnInit() { this.loadForfaits();}

  trackById(index: number, item: Forfait) {return item.idForfait;}

  loadForfaits() {
    this.shopOoredooService.getForfaits().subscribe((data: Forfait[]) => {
      this.forfaits = data; });}

 
}