import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { DataService } from '../../services/data.service';
import { Parcela, Actividad, ClimaRegistro } from '../../models/data.models';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent {
  parcelas: Parcela[] = [];
  actividades: Actividad[] = [];
  clima!: ClimaRegistro;

  stats: { label: string; value: number; subtitle: string; icon: string; color: string; bg: string }[] = [];

  // Chart data for line chart
  chartMonths = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun'];
  chartLines = [
    { name: 'Trigo', color: '#28C76F', points: [25, 30, 45, 48, 50, 55] },
    { name: 'Maíz', color: '#f59e0b', points: [20, 25, 28, 35, 42, 50] },
    { name: 'Arroz', color: '#3b82f6', points: [30, 28, 35, 40, 38, 45] },
  ];

  // Pie chart data
  pieData = [
    { name: 'Maíz', value: 35, color: '#28C76F' },
    { name: 'Trigo', value: 25, color: '#f59e0b' },
    { name: 'Tomate', value: 20, color: '#ef4444' },
    { name: 'Frijol', value: 12, color: '#3b82f6' },
    { name: 'Otros', value: 8, color: '#9ca3af' },
  ];

  // Activities timeline
  timelineActivities: { titulo: string; parcela: string; tiempo: string; color: string }[] = [];

  constructor(private dataService: DataService) {
    this.parcelas = this.dataService.getParcelas();
    this.actividades = this.dataService.getActividades();
    const climaRegs = this.dataService.getClimaRegistros();
    this.clima = climaRegs[0];

    this.stats = [
      {
        label: 'Cultivos Activos',
        value: this.dataService.getCultivos().filter(c => c.activo).length,
        subtitle: '+12%',
        icon: 'fa-solid fa-chart-line',
        color: '#28C76F',
        bg: '#e8faf0'
      },
      {
        label: 'Parcelas en Uso',
        value: this.dataService.getParcelasActivas(),
        subtitle: '+5%',
        icon: 'fa-solid fa-location-dot',
        color: '#3b82f6',
        bg: '#eff6ff'
      },
      {
        label: 'Próximas Cosechas',
        value: this.dataService.getCosechasPendientes() || 7,
        subtitle: 'Esta semana',
        icon: 'fa-regular fa-calendar-check',
        color: '#f59e0b',
        bg: '#fffbeb'
      },
      {
        label: 'Alertas',
        value: this.dataService.getNotificacionesNoLeidas(),
        subtitle: 'Requieren atención',
        icon: 'fa-solid fa-triangle-exclamation',
        color: '#ef4444',
        bg: '#fef2f2'
      }
    ];

    // Configurar Pie Chart basado en Area Sembrada
    const siembras = this.dataService.getSiembras();
    const areaPorCultivo: Record<string, number> = {};
    let totalHectareas = 0;

    siembras.forEach(siembra => {
      const cultivo = this.dataService.getCultivoById(siembra.cultivoId);
      if (cultivo) {
        areaPorCultivo[cultivo.nombre] = (areaPorCultivo[cultivo.nombre] || 0) + siembra.areaSembradaHa;
        totalHectareas += siembra.areaSembradaHa;
      }
    });

    const definedColors = ['#28C76F', '#f59e0b', '#ef4444', '#3b82f6', '#8b5cf6'];
    let idx = 0;
    this.pieData = Object.keys(areaPorCultivo).map(nombreCultivo => {
      const valorArea = areaPorCultivo[nombreCultivo];
      const porcentajeReal = parseFloat(((valorArea / totalHectareas) * 100).toFixed(1));
      const obj = {
        name: nombreCultivo,
        value: porcentajeReal,
        color: definedColors[idx % definedColors.length]
      };
      idx++;
      return obj;
    });

    this.loadTimeline();
  }

  loadTimeline(): void {
    const actividadesBD = this.dataService.getActividadesRecientes();
    this.timelineActivities = actividadesBD.map(act => {
      const parcela = this.dataService.getParcelaById(act.parcelaId);
      const nombreP = parcela ? parcela.nombre : 'Parcela';
      const siembra = this.dataService.getSiembraActivaByParcelaId(act.parcelaId);
      const nombreC = siembra ? this.dataService.getCultivoById(siembra.cultivoId)?.nombre : 'Cultivo';
      
      const eventDate = new Date(act.fechaActividad);
      const formatter = new Intl.RelativeTimeFormat('es', { style: 'long' });
      // Simulando HOY = Abril 2026 para que se adapte al calendario:
      let diffMs = (new Date(2026, 3, 15).getTime() - eventDate.getTime());
      const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
      const hours = Math.floor(diffMs / (1000 * 60 * 60));
      let recency = '';
      if (hours < 24 && hours > 0) recency = `Hace ${hours} horas`;
      else if (days > 0) recency = `Hace ${days} días`;
      else recency = `Hoy`;

      let iconColor = '#9ca3af';
      if (act.tipo === 'Riego') iconColor = '#3b82f6';
      if (act.tipo === 'Fumigacion') iconColor = '#ef4444';
      if (act.tipo === 'Fertilizacion') iconColor = '#8b5cf6';
      if (act.tipo === 'Cosecha') iconColor = '#f59e0b';
      if (act.tipo === 'Siembra') iconColor = '#28C76F';

      return {
        titulo: `${act.tipo} Registrado/a`,
        parcela: `${nombreP} · ${nombreC}`,
        tiempo: recency, 
        color: iconColor
      };
    });
  }

  // SVG line chart path builder
  getLinePath(points: number[]): string {
    const width = 500;
    const height = 200;
    const padding = 20;
    const stepX = (width - padding * 2) / (points.length - 1);
    const maxVal = 100;

    return points.map((p, i) => {
      const x = padding + i * stepX;
      const y = height - padding - (p / maxVal) * (height - padding * 2);
      return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
    }).join(' ');
  }

  // SVG pie chart - compute arc paths
  getPieSlices(): { path: string; color: string; name: string; value: number }[] {
    const total = this.pieData.reduce((s, d) => s + d.value, 0);
    const cx = 120, cy = 120, r = 100;
    let startAngle = -90;
    const slices: { path: string; color: string; name: string; value: number }[] = [];

    this.pieData.forEach(d => {
      const angle = (d.value / total) * 360;
      const endAngle = startAngle + angle;
      const startRad = (startAngle * Math.PI) / 180;
      const endRad = (endAngle * Math.PI) / 180;
      const x1 = cx + r * Math.cos(startRad);
      const y1 = cy + r * Math.sin(startRad);
      const x2 = cx + r * Math.cos(endRad);
      const y2 = cy + r * Math.sin(endRad);
      const largeArc = angle > 180 ? 1 : 0;
      const path = `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} Z`;
      slices.push({ path, color: d.color, name: d.name, value: d.value });
      startAngle = endAngle;
    });

    return slices;
  }

  getCondicionIcon(): string {
    if (!this.clima) return 'fa-solid fa-sun';
    if (this.clima.condicion.includes('nublado')) return 'fa-solid fa-cloud-sun';
    if (this.clima.condicion.includes('Lluvia')) return 'fa-solid fa-cloud-rain';
    return 'fa-solid fa-sun';
  }

  // --- MODAL DE REGISTRO MANUAL ---
  showActivityModal = false;
  activityForm = {
    tipo: 'Fumigacion',
    parcelaId: '',
    descripcion: ''
  };

  openActivityModal() {
    this.showActivityModal = true;
    if (this.parcelas.length > 0) {
      this.activityForm.parcelaId = this.parcelas[0].id; // default
    }
  }

  closeActivityModal() {
    this.showActivityModal = false;
    this.activityForm.descripcion = '';
  }

  submitActivity() {
    if (!this.activityForm.parcelaId) return;
    this.dataService.registrarActividadManual(this.activityForm);
    this.actividades = this.dataService.getActividades();
    this.loadTimeline();
    this.closeActivityModal();
  }
}

