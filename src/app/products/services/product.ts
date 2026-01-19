import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product } from '../types/product';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})

export class ProductService {
  private readonly apiUrl = 'https://dummyjson.com/products?limit=4'  

  constructor(private http: HttpClient) {}
  
  getProducts(): Observable<Product[]> {
    return this.http.get<{products: any[]}>(this.apiUrl).pipe(
      map(response => response.products.map(p => ({
        id: p.id,
        title: p.title,
        price: p.price,
        description: p.description,
        category: p.category,
        image: p.thumbnail,
        tags: p.tags || []
      })))
    );
  }

  getProductById(id: number): Observable<Product> {
    return this.http.get<any>(`${this.apiUrl}/${id}`).pipe(
      map(p => ({
        id: p.id,
        title: p.title,
        price: p.price,
        description: p.description,
        category: p.category,
        image: p.thumbnail,
        tags: p.tags || []
      }))
    );
  }
}
