import { Component, viewChild } from '@angular/core';
import { ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-footer',
  imports: [CommonModule],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer {
  @ViewChild('footerList', { static: false }) footerList!: ElementRef;

  expandedItems: { [key: string]: boolean } = {};

  footerItems = [
    {
      label: 'Recursos',
      children: [
        { label: 'Tarjetas regalo', link: '/tarjetas-regalo' },
        { label: 'Tarjetas regalo corporativas', link: '/tarjetas-regalo-corporativas' },
        { label: 'Buscar en tienda', link: '/buscar-en-tienda' },
        { label: 'Nike journal', link: '/nike-journal' },
        { label: 'Hazte miembro', link: '/hazte-miembro' },
        { label: 'Comentarios', link: '/comentarios' },
        { label: 'Códigos promocionales', link: '/codigos-promocionales' },
        { label: 'Consejos sobre productos', link: '/consejos-sobre-productos' },
        { label: 'Running Shoe Finder', link: '/running-shoe-finder' },
      ]
    },
    {
      label: 'Ayuda',
      children: [
        { label: 'Obtener ayuda', link: '/obtener-ayuda' },
        { label: 'Estado del pedido', link: '/estado-del-pedido' },
        { label: 'Envíos y entregas', link: '/envios' },
        { label: 'Devoluciones', link: '/devoluciones' },
        { label: 'Opciones de pago', link: '/opciones-de-pago' },
        { label: 'Contactar con nosotros', link: '/contactar-con-nosotros' },
        { label: 'Evaluaciones', link: '/evaluaciones' },
        { label: 'Ayuda con los códigos promocionales de Nike', link: '/ayuda-codigos-promocionales' }
      ]
    },
    {
      label: 'Empresa',
      children: [
        { label: 'Acerca de Nike', link: '/acerca-de-nike' },
        { label: 'Novedades', link: '/novedades' },
        { label: 'Empleos', link: '/empleos' },
        { label: 'Inversores', link: '/inversores' },
        { label: 'Sostenibilidad', link: '/sostenibilidad' },
        { label: 'Accesibilidad', link: '/accesibilidad' },
        { label: 'Propósito', link: '/proposito' },
        { label: 'Nike coaching', link: '/nike-coaching' },
        { label: 'Informar de un problema', link: '/informar-de-un-problema' },
      ]
    },
    {
      label: 'Descuentos de la comunidad',
      children: [
        { label: 'Estudiantes', link: '/descuentos-para-estudiantes' },
        { label: 'Docentes', link: '/descuentos-para-docentes' },
        { label: 'Servicios de emergencia', link: '/descuentos-para-servicios-de-emergencia' },
        { label: 'Atención sanitaria', link: '/descuentos-para-atencion-sanitaria' },
      ]
    },
  ]

  toogleDropdown(item: any): void {
    if (item.children) {
      this.expandedItems[item.label] = !this.expandedItems[item.label];
    }
  }

  isExpanded(item: any): boolean {
    return !!this.expandedItems[item.label];
  }


}
