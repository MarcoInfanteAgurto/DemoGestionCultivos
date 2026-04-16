import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { DataService } from '../../services/data.service';
import { Parcela } from '../../models/data.models';

@Component({
  selector: 'app-parcelas',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './parcelas.component.html',
  styleUrl: './parcelas.component.scss'
})
export class ParcelasComponent {
  allParcelas: Parcela[] = [];
  filteredParcelas: Parcela[] = [];
  searchTerm = '';
  activeFilter = 'Todas';

  // Form State
  showAddModal = false;
  newParcela: Partial<Parcela> = {
    nombre: '',
    areaHectareas: 0,
    tipoSuelo: 'Franco-arcilloso',
    estado: 'Disponible',
    latitud: -13.5,
    longitud: -76.1,
    imagenMapa: 'assets/images/campo_maiz.png'
  };

  // Image Selection
  selectedImageUrl: string = '';

  filters = ['Todas', 'Disponible', 'Sembrada', 'En crecimiento', 'En cosecha', 'Cosechada'];

  constructor(private dataService: DataService, private router: Router) {
    this.refreshParcelas();
  }

  // Public getter for template access
  get currentUserId(): string {
    return this.dataService.getUsuarioActual().id;
  }

  refreshParcelas(): void {
    this.allParcelas = this.dataService.getParcelas();
    this.applyFilters();
  }

  setFilter(filter: string): void {
    this.activeFilter = filter;
    this.applyFilters();
  }

  applyFilters(): void {
    let result = [...this.allParcelas];

    if (this.activeFilter !== 'Todas') {
      result = result.filter(p => p.estado === this.activeFilter);
    }

    if (this.searchTerm.trim()) {
      const term = this.searchTerm.toLowerCase();
      result = result.filter(p =>
        p.nombre.toLowerCase().includes(term) ||
        p.tipoSuelo.toLowerCase().includes(term)
      );
    }

    this.filteredParcelas = result;
  }

  getCultivoNombre(parcelaId: string): string {
    return this.dataService.getCultivoNombreForParcela(parcelaId);
  }

  getProgreso(parcelaId: string): number {
    return this.dataService.getProgresoForParcela(parcelaId);
  }

  getProgresoColor(progreso: number): string {
    if (progreso >= 80) return '#28C76F';
    if (progreso >= 50) return '#f59e0b';
    return '#3b82f6';
  }

  getEstadoClass(estado: string): string {
    const map: Record<string, string> = {
      'En crecimiento': 'en-crecimiento',
      'En cosecha': 'en-cosecha',
      'Sembrada': 'sembrada',
      'Disponible': 'disponible',
      'En descanso': 'en-descanso',
      'Cosechada': 'cosechada'
    };
    return map[estado] || 'disponible';
  }

  verDetalle(parcelaId: string): void {
    // Siempre navegar con el ID de la parcela para mantener coherencia
    // El componente de seguimiento manejará la lógica de buscar siembra activa
    this.router.navigate(['/seguimiento', parcelaId]);
  }

  // --- MODAL METHODS ---
  openModal(): void {
    this.showAddModal = true;
    this.resetForm();
  }

  closeModal(): void {
    this.showAddModal = false;
  }

  resetForm(): void {
    this.newParcela = {
      nombre: '',
      areaHectareas: 0,
      tipoSuelo: 'Franco-arcilloso',
      estado: 'Disponible',
      latitud: -13.5,
      longitud: -76.1,
      imagenMapa: 'assets/images/campo_maiz.png'
    };
    this.selectedImageUrl = '';
  }

  // Image Selection from PC
  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    
    if (file) {
      // Crear URL temporal para la imagen seleccionada
      const imageUrl = URL.createObjectURL(file);
      this.selectedImageUrl = imageUrl;
      this.newParcela.imagenMapa = imageUrl;
    }
    
    // Resetear el input para permitir seleccionar el mismo archivo nuevamente
    input.value = '';
  }

  removeSelectedImage(): void {
    this.selectedImageUrl = '';
    this.newParcela.imagenMapa = 'assets/images/campo_maiz.png';
  }

  guardarParcela(): void {
    if (this.newParcela.nombre && this.newParcela.areaHectareas! > 0) {
      this.dataService.addParcela(this.newParcela);
      this.refreshParcelas();
      this.closeModal();
    }
  }
}
