import { CurrencyPipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';

@Component({
  selector: 'app-product-list',
  imports: [CurrencyPipe],
  templateUrl: './product-list.html',
  styleUrl: './product-list.scss'
  
})
export class ProductList {

  products = [
    { id: 1, name: 'Whey Protein', price: 850000 },
    { id: 2, name: 'Creatine', price: 450000 }
  ];

  constructor(private http: HttpClient) {

  }

  getProducts() {
    return this.http.get('assets/products.json');
  }
}
