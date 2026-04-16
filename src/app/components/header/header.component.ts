import { Component, Output, EventEmitter, ElementRef, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { DataService } from '../../services/data.service';
import { Usuario, Notificacion } from '../../models/data.models';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {
  @Output() menuToggle = new EventEmitter<void>();

  toggleSidebar(): void {
    this.menuToggle.emit();
  }

  usuario!: Usuario;
  notificaciones: Notificacion[] = [];
  showNotifications = false;

  constructor(private dataService: DataService, private eRef: ElementRef) {
    this.usuario = this.dataService.getUsuarioActual();
    this.refreshNotifications();
  }

  get notificacionesNoLeidas(): number {
    return this.notificaciones.filter(n => !n.leida).length;
  }

  toggleNotifications(): void {
    this.showNotifications = !this.showNotifications;
    if (this.showNotifications) this.refreshNotifications();
  }

  @HostListener('document:click', ['$event'])
  clickout(event: Event) {
    if (!this.eRef.nativeElement.contains(event.target)) {
      this.showNotifications = false;
    }
  }

  marcarLeida(noti: Notificacion, event: Event): void {
    event.stopPropagation(); // Evitar cerrar el dropdown
    noti.leida = true;
    // Esto se actualizaría en la DB real. Aquí persiste en memoria del local array
  }

  marcarTodasLeidas(): void {
    this.notificaciones.forEach(n => n.leida = true);
  }

  refreshNotifications(): void {
    // Top 5 recientes
    this.notificaciones = [...this.dataService.getNotificaciones()].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    ).slice(0, 5);
  }

  formatRelative(dateStr: string): string {
    const eventDate = new Date(dateStr);
    let diffMs = (new Date(2025, 5, 12).getTime() - eventDate.getTime());
    const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    const hours = Math.floor(diffMs / (1000 * 60 * 60));
    if (hours < 24 && hours > 0) return `Hace ${hours} horas`;
    if (days > 0) return `Hace ${days} días`;
    return 'Hoy';
  }
}
