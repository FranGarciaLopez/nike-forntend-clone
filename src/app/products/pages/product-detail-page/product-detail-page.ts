import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { ChangeDetectorRef } from '@angular/core';
import { localImage } from '../../services/product';

interface productDetails {
  id: number;
  title: string;
  description: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand: string;
  category: string;
  thumbnail: string;
  images: string[];
}

@Component({
  selector: 'app-product-detail-page',
  imports: [CommonModule],
  templateUrl: './product-detail-page.html',
  styleUrl: './product-detail-page.scss',
})
export class ProductDetailPage {
  productId: string | null = null;
  productDetails: productDetails | null = null;
  loading = true;

  constructor(private route: ActivatedRoute, private http: HttpClient, private cdr: ChangeDetectorRef) {
    this.productId = this.route.snapshot.paramMap.get('id');
    this.fetchProductDetails(this.productId);
    this.loading = true;
  }

  fetchProductDetails(productId: string | null = this.productId): void {
    if (!productId) return;

    this.http
      .get<productDetails>(`https://dummyjson.com/products/${productId}`)
      .subscribe({
        next: (data) => {
          const image = localImage(data.id);
          this.productDetails = { ...data, thumbnail: image, images: [image] };
          this.loading = false;
          this.cdr.detectChanges();
        },
        error: (err) => {
          console.error('Error fetching product details:', err);
        }
      });
  }
}
