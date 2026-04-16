import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../services/data.service';
import { Notificacion, Actividad } from '../../models/data.models';

interface TimelineEvent {
  id: string;
  tipo: string;
  titulo: string;
  descripcion: string;
  fecha: string;
  prioridad?: string;
  isNoti: boolean;
  leida?: boolean;
}

@Component({
  selector: 'app-notificaciones',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './notificaciones.html',
  styleUrl: './notificaciones.scss'
})
export class NotificacionesComponent implements OnInit {
  unifiedTimeline: TimelineEvent[] = [];
  filteredTimeline: TimelineEvent[] = [];
  activeFilter: 'todas' | 'urgentes' | 'noleidas' | 'actividades' = 'todas';

  constructor(private dataService: DataService) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    const notis = this.dataService.getNotificaciones();
    const acts = this.dataService.getActividades();

    // Mapear ambos a una estructura común
    const mappedNotis: TimelineEvent[] = notis.map(n => ({
      id: n.id,
      tipo: n.tipo,
      titulo: n.titulo,
      descripcion: n.mensaje,
      fecha: n.createdAt,
      prioridad: n.prioridad,
      leida: n.leida,
      isNoti: true
    }));

    const mappedActs: TimelineEvent[] = acts.map(a => ({
      id: a.id,
      tipo: a.tipo,
      titulo: `Registro de ${a.tipo}`,
      descripcion: a.descripcion,
      fecha: a.fechaActividad,
      isNoti: false
    }));

    this.unifiedTimeline = [...mappedNotis, ...mappedActs];
    this.applyFilter();
  }

  setFilter(filter: any): void {
    this.activeFilter = filter;
    this.applyFilter();
  }

  applyFilter(): void {
    if (this.activeFilter === 'urgentes') {
      this.filteredTimeline = this.unifiedTimeline.filter(t => t.isNoti && (t.prioridad === 'Urgente' || t.prioridad === 'Alta'));
    } else if (this.activeFilter === 'noleidas') {
      this.filteredTimeline = this.unifiedTimeline.filter(t => t.isNoti && !t.leida);
    } else if (this.activeFilter === 'actividades') {
      this.filteredTimeline = this.unifiedTimeline.filter(t => !t.isNoti);
    } else {
      this.filteredTimeline = [...this.unifiedTimeline];
    }
    
    // Ordenar por fecha (más recientes primero)
    this.filteredTimeline.sort((a, b) => 
      new Date(b.fecha).getTime() - new Date(a.fecha).getTime()
    );
  }

  marcarComoLeida(event: TimelineEvent): void {
    if (event.isNoti) {
      this.dataService.marcarNotificacionLeida(event.id);
      this.loadData();
    }
  }

  marcarTodoLeido(): void {
    this.dataService.marcarTodasNotificacionesLeidas();
    this.loadData();
  }

  eliminarItem(event: TimelineEvent): void {
    if (event.isNoti) {
      this.dataService.eliminarNotificacion(event.id);
    } else {
      // Deletion of activities logic could go here if needed
    }
    this.loadData();
  }

  formatRelative(dateStr: string): string {
    const date = new Date(dateStr);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    
    if (diffHours < 1) return 'Hace unos minutos';
    if (diffHours < 24) return `Hace ${diffHours} horas`;
    return `Hace ${Math.floor(diffHours / 24)} días`;
  }

  getIconClass(event: TimelineEvent): string {
    if (event.tipo === 'Riego') return 'fa-solid fa-droplet';
    if (event.tipo === 'Clima') return 'fa-solid fa-cloud-sun-rain';
    if (event.tipo === 'Cosecha') return 'fa-solid fa-wheat-awn';
    if (event.tipo === 'Siembra') return 'fa-solid fa-seedling';
    if (event.tipo === 'Fumigación') return 'fa-solid fa-vial';
    return 'fa-solid fa-circle-exclamation';
  }
}
