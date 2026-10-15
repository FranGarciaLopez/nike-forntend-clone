import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductService } from '../../products/services/product';
import { Product } from '../../products/types/product';

const LOCAL_IMAGE_COUNT = 4;
const product_card_details = [
  {
    title: 'Pegasus Plus 2',
    description: 'Every. Day. Speed.',
    buttonText: 'Comprar'
  },
  {
    title: 'Colores a tu gusto',
    description: 'En modo burgundy',
    buttonText: 'Comprar para mujer'
  },
  {
    title: 'Tatum 5',
    description: 'Preparate para despegar',
    buttonText: 'Comprar'
  },
  {
    title: 'Phantom 6 de Erlin Haaland',
    description: 'Imposible de contener',
    buttonText: 'Comprar'
  }
]

@Component({
  selector: 'app-landing-page',
  imports: [RouterLink],
  templateUrl: './landing-page.html',
  styleUrl: './landing-page.scss',
})
export class LandingPage implements OnInit {
  private readonly productService = inject(ProductService);

  featuredProducts = signal<Product[]>([]);
  loading = signal(true);
  error = signal<string | null>(null);
  productCardDetails = product_card_details;

  // Files in /public are served from the site root: /nike-just-do-it-1.avif ... /nike-just-do-it-4.avif
  private localImage(index: number): string {
    return `/nike-just-do-it-${(index % LOCAL_IMAGE_COUNT) + 1}.avif`;
  }

  ngOnInit(): void {
    this.productService.getProducts().subscribe({
      next: (products) => {
        this.featuredProducts.set(
          products.map((product, i) => ({ ...product, image: this.localImage(i) }))
        );
        this.loading.set(false);
        this.error.set(null);
      },
      error: () => {
        this.error.set('No se pudieron cargar los productos destacados.');
        this.loading.set(false);
      }
    });
  }
}
