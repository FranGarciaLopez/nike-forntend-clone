import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface BreadcrumbProps {
  label: string;
  url?: string;
}

@Component({
  selector: 'app-breadcrumb',
  imports: [CommonModule],
  templateUrl: './breadcrumb.html',
  styleUrl: './breadcrumb.scss',
})
export class Breadcrumb {
  breadcrumbs: BreadcrumbProps[] = [];

  constructor() {
    // Example static breadcrumb trail
    this.breadcrumbs = [
      { label: 'Home', url: '/' },
      { label: 'Products', url: '/products' },
      { label: 'Product Details' }
    ];
  }
  
}
