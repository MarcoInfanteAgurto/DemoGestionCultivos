import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DataService } from '../../services/data.service';
import { EventoCalendario, Parcela } from '../../models/data.models';

interface CalendarDay {
  date: number;
  month: number;
  year: number;
  isCurrentMonth: boolean;
  isToday: boolean;
  events: EventoCalendario[];
}

@Component({
  selector: 'app-calendario',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './calendario.component.html',
  styleUrl: './calendario.component.scss'
})
export class CalendarioComponent {
  eventos: EventoCalendario[];
  currentDate = new Date();
  currentMonth: number;
  currentYear: number;
  calendarDays: CalendarDay[] = [];

  dayNames = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
  stats: { label: string; value: number; fontColor: string }[] = [];

  // Selección y Modal
  selectedDate: Date;
  selectedDayLabel: string = '';
  showConfirmModal = false;
  selectedEventToComplete: EventoCalendario | null = null;

  // Formulario de Evento
  showAddModal = false;
  parcelas: Parcela[] = [];
  newEvento: Partial<EventoCalendario> = {
    titulo: '',
    tipo: 'Siembra',
    parcelaId: '',
    siembraId: null,
    fechaInicio: '',
    fechaFin: null,
    color: '#22c55e'
  };

  tiposEvento = [
    { value: 'Siembra', label: 'Siembra', color: '#22c55e', icon: 'fa-solid fa-seedling' },
    { value: 'Cosecha', label: 'Cosecha', color: '#f59e0b', icon: 'fa-solid fa-wheat-awn' },
    { value: 'Riego', label: 'Riego', color: '#3b82f6', icon: 'fa-solid fa-droplet' },
    { value: 'Fumigación', label: 'Fumigación', color: '#8b5cf6', icon: 'fa-solid fa-vial' },
    { value: 'Fertilización', label: 'Fertilización', color: '#06b6d4', icon: 'fa-solid fa-flask' }
  ];

  constructor(private dataService: DataService) {
    this.eventos = this.dataService.getEventosCalendario();
    this.parcelas = this.dataService.getParcelas();
    // Restaurando el calendario a Abril 2026 como indicaste
    this.currentMonth = 3; // Abril (0-indexed)
    this.currentYear = 2026;
    
    // Selección automática del día actual
    this.selectedDate = new Date(); 
    this.actualizarLabelSeleccion();

    this.updateStats();
    this.generateCalendar();
  }

  get monthName(): string {
    const months = [
      'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
      'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
    ];
    return months[this.currentMonth];
  }

  updateStats(): void {
    this.stats = [
      { label: 'Eventos este mes', value: this.getEventsThisMonth(), fontColor: '#1a3a3a' },
      { label: 'Siembras', value: this.getEventsByType('Siembra'), fontColor: '#22c55e' },
      { label: 'Cosechas', value: this.getEventsByType('Cosecha'), fontColor: '#f59e0b' },
      { label: 'Próximos 7 días', value: this.getEventsNext7Days(), fontColor: '#3b82f6' }
    ];
  }

  prevMonth(): void {
    if (this.currentMonth === 0) {
      this.currentMonth = 11;
      this.currentYear--;
    } else {
      this.currentMonth--;
    }
    this.updateStats();
    this.generateCalendar();
  }

  nextMonth(): void {
    if (this.currentMonth === 11) {
      this.currentMonth = 0;
      this.currentYear++;
    } else {
      this.currentMonth++;
    }
    this.updateStats();
    this.generateCalendar();
  }

  generateCalendar(): void {
    this.calendarDays = [];
    const firstDay = new Date(this.currentYear, this.currentMonth, 1).getDay();
    const daysInMonth = new Date(this.currentYear, this.currentMonth + 1, 0).getDate();
    const daysInPrevMonth = new Date(this.currentYear, this.currentMonth, 0).getDate();

    const today = new Date();

    // Previous month days
    for (let i = firstDay - 1; i >= 0; i--) {
      const date = daysInPrevMonth - i;
      const month = this.currentMonth === 0 ? 11 : this.currentMonth - 1;
      const year = this.currentMonth === 0 ? this.currentYear - 1 : this.currentYear;
      this.calendarDays.push({
        date,
        month,
        year,
        isCurrentMonth: false,
        isToday: false,
        events: this.getEventsForDate(year, month, date)
      });
    }

    // Current month days
    for (let i = 1; i <= daysInMonth; i++) {
      const isTodayCurrent = i === today.getDate() &&
        this.currentMonth === today.getMonth() &&
        this.currentYear === today.getFullYear();

      this.calendarDays.push({
        date: i,
        month: this.currentMonth,
        year: this.currentYear,
        isCurrentMonth: true,
        isToday: isTodayCurrent,
        events: this.getEventsForDate(this.currentYear, this.currentMonth, i)
      });
    }

    // Next month days to fill the grid
    const remaining = 42 - this.calendarDays.length;
    for (let i = 1; i <= remaining; i++) {
      const month = this.currentMonth === 11 ? 0 : this.currentMonth + 1;
      const year = this.currentMonth === 11 ? this.currentYear + 1 : this.currentYear;
      this.calendarDays.push({
        date: i,
        month,
        year,
        isCurrentMonth: false,
        isToday: false,
        events: this.getEventsForDate(year, month, i)
      });
    }
  }

  getEventsForDate(year: number, month: number, day: number): EventoCalendario[] {
    return this.eventos.filter(e => {
      const eventDate = new Date(e.fechaInicio);
      return eventDate.getFullYear() === year &&
        eventDate.getMonth() === month &&
        eventDate.getDate() === day;
    });
  }

  getEventsThisMonth(): number {
    return this.eventos.filter(e => {
      const d = new Date(e.fechaInicio);
      return d.getMonth() === this.currentMonth && d.getFullYear() === this.currentYear;
    }).length;
  }

  getEventsByType(type: string): number {
    return this.eventos.filter(e => e.tipo === type).length;
  }

  getEventsNext7Days(): number {
    const now = new Date();
    const week = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
    return this.eventos.filter(e => {
      const d = new Date(e.fechaInicio);
      return d >= now && d <= week;
    }).length;
  }

  getEventIcon(tipo: string): string {
    const icons: Record<string, string> = {
      'Siembra': 'fa-solid fa-seedling',
      'Cosecha': 'fa-solid fa-wheat-awn',
      'Riego': 'fa-solid fa-droplet',
      'Fumigación': 'fa-solid fa-vial',
      'Fertilización': 'fa-solid fa-flask'
    };
    return icons[tipo] || 'fa-solid fa-calendar-day';
  }

  getUpcomingEvents(): EventoCalendario[] {
    return this.eventos.filter(e => {
      const eventDate = new Date(e.fechaInicio + 'T12:00:00');
      const now = new Date();
      return eventDate.getDate() === now.getDate() &&
             eventDate.getMonth() === now.getMonth() &&
             eventDate.getFullYear() === now.getFullYear();
    })
    .sort((a, b) => new Date(a.fechaInicio).getTime() - new Date(b.fechaInicio).getTime());
  }

  seleccionarDia(day: CalendarDay): void {
    if (!day.isCurrentMonth) {
      if (day.month < this.currentMonth || (this.currentMonth === 0 && day.month === 11)) {
        this.prevMonth();
      } else {
        this.nextMonth();
      }
    }
    this.selectedDate = new Date(day.year, day.month, day.date);
    this.actualizarLabelSeleccion();
  }

  actualizarLabelSeleccion(): void {
    const days = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
    const months = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
    this.selectedDayLabel = `${days[this.selectedDate.getDay()]}, ${this.selectedDate.getDate()} de ${months[this.selectedDate.getMonth()]}`;
  }

  isDaySelected(day: CalendarDay): boolean {
    return this.selectedDate.getDate() === day.date &&
           this.selectedDate.getMonth() === day.month &&
           this.selectedDate.getFullYear() === day.year;
  }

  getShortTitle(title: string): string {
    return title.split(' — ')[0] || title;
  }

  formatDate(dateStr: string): string {
    const d = new Date(dateStr);
    return d.toLocaleDateString('es-PE', { day: '2-digit', month: 'short' });
  }

  isToday(dateStr: string): boolean {
    const d = new Date(dateStr + 'T12:00:00'); 
    const now = new Date();
    return d.getDate() === now.getDate() &&
           d.getMonth() === now.getMonth() &&
           d.getFullYear() === now.getFullYear();
  }

  getParcelaName(event: EventoCalendario): string {
    const p = this.dataService.getParcelaById(event.parcelaId);
    return p ? p.nombre : 'Parcela';
  }

  abrirModalConfirmacion(event: EventoCalendario): void {
    this.selectedEventToComplete = event;
    this.showConfirmModal = true;
  }

  cerrarModal(): void {
    this.showConfirmModal = false;
    this.selectedEventToComplete = null;
  }

  confirmarEvento(): void {
    if (this.selectedEventToComplete) {
      this.dataService.completarEvento(this.selectedEventToComplete.id);
      this.eventos = this.dataService.getEventosCalendario();
      this.generateCalendar();
      this.updateStats();
      this.cerrarModal();
    }
  }

  // --- MODAL METHODS PARA AGREGAR EVENTO ---
  openAddModal(): void {
    this.showAddModal = true;
    this.resetForm();
  }

  closeAddModal(): void {
    this.showAddModal = false;
  }

  resetForm(): void {
    const today = new Date();
    const formattedDate = today.toISOString().split('T')[0];
    
    this.newEvento = {
      titulo: '',
      tipo: 'Siembra',
      parcelaId: this.parcelas.length > 0 ? this.parcelas[0].id : '',
      siembraId: null,
      fechaInicio: formattedDate,
      fechaFin: null,
      color: '#22c55e'
    };
  }

  onTipoChange(): void {
    const tipo = this.tiposEvento.find(t => t.value === this.newEvento.tipo);
    if (tipo) {
      this.newEvento.color = tipo.color;
    }
  }

  guardarEvento(): void {
    if (this.newEvento.titulo && this.newEvento.parcelaId && this.newEvento.fechaInicio) {
      const evento: EventoCalendario = {
        id: 'a1b2c3d4-' + Math.random().toString(36).substr(2, 9),
        usuarioId: this.dataService.getUsuarioActual().id,
        titulo: this.newEvento.titulo,
        tipo: this.newEvento.tipo || 'Siembra',
        parcelaId: this.newEvento.parcelaId,
        siembraId: this.newEvento.siembraId || null,
        fechaInicio: this.newEvento.fechaInicio,
        fechaFin: this.newEvento.fechaFin || null,
        color: this.newEvento.color || '#22c55e',
        createdAt: new Date().toISOString()
      };
      
      this.eventos.push(evento);
      this.generateCalendar();
      this.updateStats();
      this.closeAddModal();
    }
  }
}
