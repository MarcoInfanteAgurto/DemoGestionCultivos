import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { DataService } from '../../services/data.service';
import { Usuario } from '../../models/data.models';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss'
})
export class SidebarComponent {
  @Input() collapsed = false;
  @Input() mobileOpen = false;
  @Output() toggleCollapse = new EventEmitter<void>();
  @Output() closeMobile = new EventEmitter<void>();

  onLinkClick(): void {
    if (window.innerWidth <= 768) {
      this.closeMobile.emit();
    }
  }

  usuario!: Usuario;

  navItems = [
    { label: 'Dashboard', icon: 'fa-solid fa-th-large', route: '/dashboard' },
    { label: 'Parcelas', icon: 'fa-solid fa-map', route: '/parcelas' },
    { label: 'Cultivos', icon: 'fa-solid fa-seedling', route: '/cultivos' },
    { label: 'Calendario', icon: 'fa-regular fa-calendar', route: '/calendario' },
    { label: 'Notificaciones', icon: 'fa-solid fa-bell', route: '/notificaciones' },
  ];

  systemItems = [
    { label: 'Usuarios', icon: 'fa-solid fa-users', route: '/usuarios' },
    { label: 'Configuracion', icon: 'fa-solid fa-gear', route: '/configuracion' },
  ];

  constructor(private dataService: DataService) {
    this.usuario = this.dataService.getUsuarioActual();
  }
}
