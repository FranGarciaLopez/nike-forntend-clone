import { Component, signal, computed, Renderer2, Inject, PLATFORM_ID } from '@angular/core';
import { RouterOutlet, Router, NavigationEnd, RouterLink } from '@angular/router';
import { DOCUMENT, isPlatformBrowser, CommonModule } from '@angular/common';
import { Breadcrumb } from './shared/breadcrumb/breadcrumb';
import { Nav } from './shared/nav/nav';
import { Footer } from './shared/footer/footer';
import { AuthService } from './auth/services/auth.service';
import { filter } from 'rxjs';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Breadcrumb, Nav, Footer, RouterLink, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('ecommerce-frontend');
  private currentUrl = signal('');

  // Create a computed signal that depends on authService's signal
  isAuthenticated = computed(() => this.authService.isAuthenticated());

  showPromotionalImage = computed(() => {
    const url = this.currentUrl();
    const hideOnRoutes = ['/login', '/register'];

    // If URL is empty, hide everything by default (SSR safe)
    if (!url || url === '') {
      return false;
    }

    // Check if current URL starts with any hide route
    const shouldHide = hideOnRoutes.some(route => url.startsWith(route));
    return !shouldHide;
  });

  isLandingPage = computed(() => this.currentUrl().split(/[?#]/)[0] === '/');

  constructor(
    private router: Router,
    private renderer: Renderer2,
    public authService: AuthService,
    @Inject(DOCUMENT) private document: Document,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    // Set initial URL
    let initialUrl = '';

    if (isPlatformBrowser(this.platformId)) {
      // In browser, use router URL or window location
      initialUrl = this.router.url || window.location.pathname;
    } else {
      // On server, try to get URL from router
      initialUrl = this.router.url || '';
    }

    this.currentUrl.set(initialUrl);
    this.updateBodyClass(initialUrl);

    // Listen to navigation changes
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: NavigationEnd) => {
        this.currentUrl.set(event.urlAfterRedirects);
        this.updateBodyClass(event.urlAfterRedirects);
      });
  }

  private updateBodyClass(url: string): void {
    if (!isPlatformBrowser(this.platformId)) {
      return; // Skip on server
    }

    const body = this.document.body;
    const isAuthPage = url.startsWith('/login') || url.startsWith('/register');

    if (isAuthPage) {
      this.renderer.addClass(body, 'auth-page');
    } else {
      this.renderer.removeClass(body, 'auth-page');
    }
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}