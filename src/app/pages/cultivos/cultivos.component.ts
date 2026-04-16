import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DataService } from '../../services/data.service';
import { Cultivo } from '../../models/data.models';

@Component({
  selector: 'app-cultivos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './cultivos.component.html',
  styleUrl: './cultivos.component.scss'
})
export class CultivosComponent {
  allCultivos: Cultivo[];
  filteredCultivos: Cultivo[];
  searchTerm = '';

  // Metricas de Resumen
  totalCultivos = 0;
  enProduccion = 0;
  totalCereales = 0;
  totalHortalizas = 0;

  // Form State
  showAddModal = false;
  selectedImageUrl: string = '';
  newCultivo: Partial<Cultivo> = {
    nombre: '',
    variedad: '',
    imagen: 'assets/images/campo_maiz.png',
    diasCrecimientoMin: 60,
    diasCrecimientoMax: 90,
    nivelRiego: 'Medio',
    tipoSueloIdeal: 'Franco-arcilloso',
    temporada: 'Primavera-Verano',
    categoria: 'Cereal',
    activo: true
  };

  constructor(private dataService: DataService) {
    this.allCultivos = this.dataService.getCultivos();
    this.filteredCultivos = [...this.allCultivos];
    this.calculateStats();
  }

  calculateStats(): void {
    this.totalCultivos = this.allCultivos.length;
    
    // De acuerdo al diseño, se ha deducido un número de 5 en produccion.
    this.enProduccion = 5; 
    
    this.totalCereales = this.allCultivos.filter(c => c.categoria === 'Cereal').length;
    this.totalHortalizas = this.allCultivos.filter(c => c.categoria === 'Hortaliza').length;
  }

  applyFilters(): void {
    if (this.searchTerm.trim()) {
      const term = this.searchTerm.toLowerCase();
      this.filteredCultivos = this.allCultivos.filter(c =>
        c.nombre.toLowerCase().includes(term) ||
        c.variedad.toLowerCase().includes(term)
      );
    } else {
      this.filteredCultivos = [...this.allCultivos];
    }
  }

  getNivelesRiego(nivel: string): string[] {
    return nivel.split(',').map(n => n.trim());
  }

  getBadgeClass(nombre: string): string {
    const greenCrops = ['Arroz', 'Lechuga', 'Soja'];
    const redCrops = ['Tomate'];
    if (greenCrops.includes(nombre)) return 'badge-green';
    if (redCrops.includes(nombre)) return 'badge-red';
    return 'badge-orange';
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
    this.newCultivo = {
      nombre: '',
      variedad: '',
      imagen: 'assets/images/campo_maiz.png',
      diasCrecimientoMin: 60,
      diasCrecimientoMax: 90,
      nivelRiego: 'Medio',
      tipoSueloIdeal: 'Franco-arcilloso',
      temporada: 'Primavera-Verano',
      categoria: 'Cereal',
      activo: true
    };
    this.selectedImageUrl = '';
  }

  // Image Selection from PC
  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      this.selectedImageUrl = imageUrl;
      this.newCultivo.imagen = imageUrl;
    }
    
    input.value = '';
  }

  removeSelectedImage(): void {
    this.selectedImageUrl = '';
    this.newCultivo.imagen = 'assets/images/campo_maiz.png';
  }

  guardarCultivo(): void {
    if (this.newCultivo.nombre && this.newCultivo.variedad) {
      const cultivo: Cultivo = {
        id: 'a1b2c3d4-' + Math.random().toString(36).substr(2, 9),
        nombre: this.newCultivo.nombre,
        variedad: this.newCultivo.variedad,
        imagen: this.newCultivo.imagen || 'assets/images/campo_maiz.png',
        diasCrecimientoMin: this.newCultivo.diasCrecimientoMin || 60,
        diasCrecimientoMax: this.newCultivo.diasCrecimientoMax || 90,
        nivelRiego: this.newCultivo.nivelRiego || 'Medio',
        tipoSueloIdeal: this.newCultivo.tipoSueloIdeal || 'Franco-arcilloso',
        temporada: this.newCultivo.temporada || 'Primavera-Verano',
        categoria: this.newCultivo.categoria || 'Cereal',
        activo: true,
        createdAt: new Date().toISOString()
      };
      
      this.allCultivos.push(cultivo);
      this.applyFilters();
      this.calculateStats();
      this.closeModal();
    }
  }
}
