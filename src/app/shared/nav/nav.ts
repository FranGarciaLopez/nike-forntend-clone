import { Component, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { link } from 'node:fs';

@Component({
  selector: 'app-nav',
  imports: [CommonModule],
  templateUrl: './nav.html',
  styleUrl: './nav.scss',
})
export class Nav {
  @ViewChild('navList', { static: false }) navList!: ElementRef;
  
  expandedItems: { [key: string]: boolean } = {};

  navItems = [
    { label: 'Zapatillas', link: '/zapatillas', },
    { label: 'Camisetas y partes de arriba', link: '/nuevo-partes-de-arriba' },
    { label: 'Pantalones cortos', link: '/nuevo-pantalones-cortos' },
    { label: 'Pantalones y mallas', link: '/nuevo-pantalones-y-mallas'},
    { label: 'Accesorios y equipamiento', link: '/nuevo-accesorios-y-equipamiento' },
    { label: 'Chaquetas y chalecos', link: '/nuevo-chaquetas-y-chalecos' },
    { label: 'Sudaderas y hoodies', link: '/nuevo-sudaderas-y-hoodies' },
    { label: 'Chándales', link: '/nuevo-chandales' },
    { label: 'Compresión y capas base', link: '/nuevo-compresion-y-capas-base' },
    { label: 'Calcetines', link: '/calcetines' },
    { 
      label: 'Sexo',
      link: '/sexo', 
      children: [
        { label: 'Hombre', link: '/sexo/hombre' },
        { label: 'Mujer', link: '/sexo/mujer' },
        { label: 'Unisex', link: '/sexo/unisex' },
      ]
    },
    {
      label: 'Niño/a',
      link: '/niño-a',
      children: [
        { label: 'Para niño', link: '/para-niño' },
        { label: 'Para niña', link: '/para-niña' },
      ]
    },
  ];

  toggleDropdown(item: any): void {
    if (item.children) {
      this.expandedItems[item.label] = !this.expandedItems[item.label];
    }
  }

  isExpanded(item: any): boolean {
    return !!this.expandedItems[item.label];
  }

  scrollLeft(): void {
    const container = this.navList.nativeElement;
    const scrollAmount = container.offsetWidth;
    container.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
  }

  scrollRight(): void {
    const container = this.navList.nativeElement;
    const scrollAmount = container.offsetWidth;
    container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  }
}
