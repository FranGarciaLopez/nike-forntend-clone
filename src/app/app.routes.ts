import { Routes } from '@angular/router';
import { LandingPage } from './pages/landing-page/landing-page'
import { ProductsPage } from './products/pages/products-page/products-page';
import { ProductDetailPage } from './products/pages/product-detail-page/product-detail-page';
import { ProfilePage } from './auth/pages/profile-page/profile-page';

export const routes: Routes = [
       {
              path: '',
              component: LandingPage,
              data: { breadcrumb: 'Landing' }
       },
       {
              path: 'new-products',
              component: ProductsPage,
              data: { breadcrumb: 'Products' }
       },
       {
              path: 'products/:id',
              component: ProductDetailPage,
              data: { breadcrumb: 'Product Details' }
       },
       {
              path: 'login',
              loadComponent: () => import('./auth/pages/login-page/login-page').then(m => m.LoginPage),
              data: { breadcrumb: 'Login' }
       },
       {
              path: 'register',
              loadComponent: () => import('./auth/pages/register-page/register-page').then(m => m.RegisterPage),
              data: { breadcrumb: 'Register' }
       },
       {
              path: 'profile',
              component: ProfilePage,
              data: { breadcrumb: 'Profile' }
       }
];
