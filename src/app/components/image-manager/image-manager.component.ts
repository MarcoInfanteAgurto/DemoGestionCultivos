import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MultiUserFileService, UserImage, UserStorageQuota } from '../../services/multi-user-file.service';

@Component({
  selector: 'app-image-manager',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './image-manager.component.html',
  styleUrl: './image-manager.component.scss'
})
export class ImageManagerComponent {
  @Input() userId?: string;
  @Input() selectedImageUrl?: string;
  @Output() imageSelected = new EventEmitter<string>();
  @Output() imageUploaded = new EventEmitter<UserImage>();

  uploadMethod: 'file' | 'url' | 'gallery' = 'gallery';
  selectedFile: File | null = null;
  imagePreview: string = '';
  isDragOver = false;
  externalUrl = '';
  userImages: UserImage[] = [];
  userQuota: UserStorageQuota | null = null;
  isLoading = false;

  constructor(private fileService: MultiUserFileService) {
    this.loadUserData();
  }

  async loadUserData(): Promise<void> {
    try {
      this.userImages = this.fileService.getUserImages(this.userId);
      this.userQuota = this.fileService.getUserQuota(this.userId);
    } catch (error) {
      console.error('Error cargando datos de usuario:', error);
    }
  }

  // Manejo de archivos
  onFileSelected(event: any): void {
    const file = event.target.files[0];
    if (file) {
      this.processFile(file);
    }
  }

  onDragOver(event: DragEvent): void {
    event.preventDefault();
    this.isDragOver = true;
  }

  onDragLeave(event: DragEvent): void {
    event.preventDefault();
    this.isDragOver = false;
  }

  onDrop(event: DragEvent): void {
    event.preventDefault();
    this.isDragOver = false;
    
    const files = event.dataTransfer?.files;
    if (files && files.length > 0) {
      this.processFile(files[0]);
    }
  }

  private processFile(file: File): void {
    const validation = this.fileService.validateFile(file, this.userId);
    if (!validation.valid) {
      alert(validation.error);
      return;
    }

    this.selectedFile = file;
    this.createPreview(file);
  }

  private createPreview(file: File): void {
    const reader = new FileReader();
    reader.onload = (e) => {
      this.imagePreview = e.target?.result as string;
    };
    reader.readAsDataURL(file);
  }

  removeSelectedFile(): void {
    this.selectedFile = null;
    this.imagePreview = '';
    if (this.externalUrl) {
      this.externalUrl = '';
    }
  }

  // Subida de imagen
  async uploadImage(): Promise<void> {
    if (!this.selectedFile) return;

    this.isLoading = true;
    try {
      const uploadedImage = await this.fileService.uploadImage(this.selectedFile, this.userId);
      
      // Actualizar lista de imágenes
      await this.loadUserData();
      
      // Seleccionar la imagen subida
      this.selectImage(uploadedImage.url);
      
      // Emitir eventos
      this.imageUploaded.emit(uploadedImage);
      
      // Limpiar formulario
      this.removeSelectedFile();
      this.uploadMethod = 'gallery';
      
    } catch (error) {
      console.error('Error subiendo imagen:', error);
      alert('Error al subir la imagen: ' + error);
    } finally {
      this.isLoading = false;
    }
  }

  // Manejo de URL externa
  useExternalUrl(): void {
    if (this.externalUrl.trim()) {
      this.selectImage(this.externalUrl.trim());
      this.uploadMethod = 'gallery';
    }
  }

  // Selección de imagen de galería
  selectImage(imageUrl: string): void {
    this.imageSelected.emit(imageUrl);
  }

  selectGalleryImage(image: UserImage): void {
    this.selectImage(image.url);
  }

  // Gestión de imágenes
  async deleteImage(image: UserImage): Promise<void> {
    if (!confirm(`¿Eliminar "${image.originalName}"?`)) return;

    try {
      await this.fileService.deleteUserImage(image.id, this.userId);
      await this.loadUserData();
      
      // Si la imagen eliminada era la seleccionada, limpiar selección
      if (this.selectedImageUrl === image.url) {
        this.imageSelected.emit('');
      }
    } catch (error) {
      console.error('Error eliminando imagen:', error);
      alert('Error al eliminar la imagen');
    }
  }

  async setAsDefault(image: UserImage): Promise<void> {
    try {
      await this.fileService.setDefaultImage(image.id, this.userId);
      await this.loadUserData();
    } catch (error) {
      console.error('Error estableciendo imagen por defecto:', error);
      alert('Error al establecer imagen por defecto');
    }
  }

  // Utilidades
  formatFileSize(bytes: number): string {
    return this.fileService.formatFileSize(bytes);
  }

  getQuotaPercentage(): number {
    return this.fileService.getQuotaPercentage(this.userId);
  }

  getQuotaColor(): string {
    const percentage = this.getQuotaPercentage();
    if (percentage >= 90) return 'danger';
    if (percentage >= 70) return 'warning';
    return 'success';
  }

  isSelected(imageUrl: string): boolean {
    return this.selectedImageUrl === imageUrl;
  }
}
