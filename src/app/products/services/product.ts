import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product } from '../types/product';
import { map } from 'rxjs/operators';

const LOCAL_IMAGE_COUNT = 4;

// Files in /public are served from the site root: /image-1.webp ... /image-4.webp
export function localImage(id: number): string {
  return `/image-${((id - 1) % LOCAL_IMAGE_COUNT) + 1}.webp`;
}

@Injectable({
  providedIn: 'root',
})

export class ProductService {
  private readonly apiUrl = 'https://dummyjson.com/products'

  constructor(private http: HttpClient) {}

  getProducts(): Observable<Product[]> {
    return this.http.get<{products: any[]}>(`${this.apiUrl}?limit=${LOCAL_IMAGE_COUNT}`).pipe(
      map(response => response.products.map(p => this.toProduct(p)))
    );
  }

  getProductById(id: number): Observable<Product> {
    return this.http.get<any>(`${this.apiUrl}/${id}`).pipe(
      map(p => this.toProduct(p))
    );
  }

  private toProduct(p: any): Product {
    return {
      id: p.id,
      title: p.title,
      price: p.price,
      description: p.description,
      category: p.category,
      image: localImage(p.id),
      tags: p.tags || []
    };
  }
}
