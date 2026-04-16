import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { DataService } from '../../services/data.service';
import { Siembra, Cultivo, Parcela, RiegoConfig, ClimaRegistro, NotaCultivo, SeguimientoFoto, Notificacion } from '../../models/data.models';

@Component({
  selector: 'app-seguimiento',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './seguimiento.component.html',
  styleUrl: './seguimiento.component.scss'
})
export class SeguimientoComponent {
  siembra: Siembra | undefined;
  cultivo: Cultivo | undefined;
  parcela: Parcela | undefined;
  riego: RiegoConfig | undefined;
  clima: ClimaRegistro | undefined;
  fotos: SeguimientoFoto[] = [];
  notas: NotaCultivo[] = [];
  alertas: Notificacion[] = [];

  notaTexto = '';

  // Timeline stages base
  stages = [
    { name: 'Preparacion', icon: 'fa-solid fa-layer-group', date: '—' },
    { name: 'Siembra', icon: 'fa-solid fa-seedling', date: '—' },
    { name: 'Germinacion', icon: 'fa-solid fa-leaf', date: '—' },
    { name: 'Crecimiento', icon: 'fa-regular fa-bell', date: '—' },
    { name: 'Cosecha', icon: 'fa-solid fa-wheat-awn', date: '—' },
  ];
  currentStageIndex = 0; // Se calcula dinámicamente

  constructor(private dataService: DataService, private route: ActivatedRoute) {
    const siembras = this.dataService.getSiembras();
    const id = this.route.snapshot.paramMap.get('id');
    
    if (id) {
      // Primero intentar encontrar si es un siembraId
      let foundSiembra = siembras.find(s => s.id === id);
      
      if (!foundSiembra) {
        // Si no es siembraId, tratar como parcelaId y buscar siembra activa
        foundSiembra = siembras.find(s => s.parcelaId === id && s.estado === 'Activa');
      }
      
      if (foundSiembra) {
        this.siembra = foundSiembra;
      }
    }

    // Si encontramos una siembra, cargar sus datos relacionados
    if (this.siembra) {
      this.cargarDatosSiembra();
    } else if (id) {
      // Si no hay siembra pero tenemos un ID, cargar datos de la parcela
      this.cargarDatosParcela(id);
    }
  }

  cargarDatosSiembra(): void {
    if (!this.siembra) return;

    const c = this.dataService.getCultivoById(this.siembra.cultivoId);
    if (c) this.cultivo = c;

    const p = this.dataService.getParcelaById(this.siembra.parcelaId);
    if (p) this.parcela = p;

    this.riego = this.dataService.getRiegoConfigBySiembraId(this.siembra!.id);

    const climaRegs = this.dataService.getClimaRegistros();
    this.clima = climaRegs.find(cr => cr.parcelaId === this.siembra!.parcelaId);
    if (!this.clima && climaRegs.length > 0) this.clima = climaRegs[0];

    this.fotos = this.dataService.getFotosBySiembraId(this.siembra!.id);
    this.notas = this.dataService.getNotasBySiembraId(this.siembra!.id);
    this.alertas = this.dataService.getNotificaciones().filter(n => !n.leida && n.parcelaId === this.siembra!.parcelaId);

    if (this.notas.length > 0) {
      this.notaTexto = this.notas[this.notas.length - 1].contenido;
    }

    // Calcular Timeline basado en la DB Real
    const fechaPreparacion = new Date(this.siembra.fechaSiembra);
    fechaPreparacion.setDate(fechaPreparacion.getDate() - 10);
    
    this.stages[0].date = this.formatDate(fechaPreparacion.toISOString());
    this.stages[1].date = this.formatDate(this.siembra.fechaSiembra);
    
    const fechaGermina = new Date(this.siembra.fechaSiembra);
    fechaGermina.setDate(fechaGermina.getDate() + 15);
    this.stages[2].date = this.formatDate(fechaGermina.toISOString());
    this.stages[3].date = 'En progreso';
    this.stages[4].date = this.siembra.fechaCosechaReal ? 
                            this.formatDate(this.siembra.fechaCosechaReal) : 
                            `Estimada: ${this.formatDate(this.siembra.fechaCosechaEstimada)}`;

    // Set stage based on siembra logic
    switch(this.siembra.etapaActual.toLowerCase()) {
      case 'preparacion': this.currentStageIndex = 0; break;
      case 'siembra': this.currentStageIndex = 1; break;
      case 'germinacion': 
      case 'germinación': this.currentStageIndex = 2; break;
      case 'crecimiento': this.currentStageIndex = 3; break;
      case 'cosecha': this.currentStageIndex = 4; break;
      default: this.currentStageIndex = 3;
    }
  }

  cargarDatosParcela(parcelaId: string): void {
    const p = this.dataService.getParcelaById(parcelaId);
    if (p) {
      this.parcela = p;
      
      // Cargar datos básicos de la parcela
      const climaRegs = this.dataService.getClimaRegistros();
      this.clima = climaRegs.find(cr => cr.parcelaId === parcelaId) || climaRegs[0];
      
      // Alertas para la parcela
      this.alertas = this.dataService.getNotificaciones().filter(n => !n.leida && n.parcelaId === parcelaId);
      
      // Si hay cultivoActualId, cargar ese cultivo
      if (p.cultivoActualId) {
        const c = this.dataService.getCultivoById(p.cultivoActualId);
        if (c) this.cultivo = c;
      }
    }
  }

  getPhotoUrls(): string[] {
    if (this.fotos.length > 0) {
      return this.fotos.map(f => f.urlFoto);
    }
    // fallback
    return [
      'https://images.unsplash.com/photo-1601593768498-904c28e53f33?w=300&h=200&fit=crop',
      'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=300&h=200&fit=crop',
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=300&h=200&fit=crop',
    ];
  }

  formatDate(date: string | null | undefined): string {
    if (!date) return '—';
    const d = new Date(date);
    return d.toLocaleDateString('es-PE', { day: '2-digit', month: 'short', year: 'numeric' });
  }

  formatTime(date: string | null | undefined): string {
    if (!date) return '—';
    const d = new Date(date);
    return `Hoy ${d.getHours()} ${d.getHours() >= 12 ? 'PM' : 'AM'}`;
  }

  getDaysAgo(date: string | null | undefined): number {
    if (!date) return 0;
    const now = new Date();
    const pastDate = new Date(date);
    const diffTime = Math.abs(now.getTime() - pastDate.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  }

  guardarNota(): void {
    if (!this.notaTexto.trim() || !this.siembra) return;
    
    // Crear nueva nota
    const nuevaNota: NotaCultivo = {
      id: this.generateId(),
      siembraId: this.siembra.id,
      usuarioId: 'a1b2c3d4-0001-0001-0001-000000000001', // Usuario actual (hardcoded para demo)
      contenido: this.notaTexto.trim(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    // Agregar a la lista de notas
    this.notas.push(nuevaNota);
    
    // Limpiar el textarea
    this.notaTexto = '';
    
    // Mostrar mensaje de éxito (podría implementarse con un toast)
    console.log('Nota guardada exitosamente');
  }

  addPhoto(): void {
    if (!this.siembra) return;
    
    // Simular selección de archivo
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = (event: any) => {
      const file = event.target.files[0];
      if (file) {
        // Simular subida de foto
        const nuevaFoto: SeguimientoFoto = {
          id: this.generateId(),
          siembraId: this.siembra!.id,
          usuarioId: 'a1b2c3d4-0001-0001-0001-000000000001', // Usuario actual
          urlFoto: URL.createObjectURL(file),
          descripcion: `Foto añadida el ${new Date().toLocaleDateString()}`,
          fechaFoto: new Date().toISOString().split('T')[0],
          createdAt: new Date().toISOString()
        };
        
        // Agregar a la lista de fotos
        this.fotos.push(nuevaFoto);
        
        console.log('Foto añadida exitosamente');
      }
    };
    input.click();
  }

  private generateId(): string {
    return 'a1b2c3d4-' + Math.random().toString(36).substr(2, 9);
  }

  // Método para verificar si hay siembra activa
  tieneSiembraActiva(): boolean {
    return this.siembra !== undefined;
  }

  // Método para obtener mensaje según el estado
  getMensajeEstado(): string {
    if (this.siembra) {
      return `Seguimiento activo de ${this.cultivo?.nombre} en ${this.parcela?.nombre}`;
    } else if (this.parcela) {
      if (this.parcela.estado === 'Disponible') {
        return `Parcela ${this.parcela.nombre} disponible para siembra`;
      } else if (this.parcela.estado === 'En descanso') {
        return `Parcela ${this.parcela.nombre} en período de descanso`;
      } else {
        return `Parcela ${this.parcela.nombre} - ${this.parcela.estado}`;
      }
    }
    return 'No se encontró información de la parcela';
  }

  // Método para exportar reporte
  exportReport(): void {
    console.log('Exportando reporte de seguimiento...');
    // Aquí se implementaría la lógica de exportación
    // Por ejemplo, generar un PDF o Excel con los datos del cultivo
  }

  // Método para refrescar datos
  refreshData(): void {
    console.log('Refrescando datos de seguimiento...');
    // Aquí se recargarían los datos desde el servicio
    this.cargarDatosSiembra();
  }
}
