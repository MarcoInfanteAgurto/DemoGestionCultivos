import { Injectable } from '@angular/core';

export interface UserImage {
  id: string;
  userId: string;
  fileName: string;
  originalName: string;
  fileSize: number;
  mimeType: string;
  url: string;
  uploadedAt: string;
  isDefault: boolean;
}

export interface UserStorageQuota {
  userId: string;
  usedSpace: number; // en bytes
  maxSpace: number;  // en bytes
  imageCount: number;
  maxImages: number;
}

@Injectable({
  providedIn: 'root'
})
export class MultiUserFileService {
  
  private readonly QUOTA_LIMITS = {
    FREE_USER: {
      maxSpace: 50 * 1024 * 1024, // 50MB
      maxImages: 20
    },
    PREMIUM_USER: {
      maxSpace: 500 * 1024 * 1024, // 500MB
      maxImages: 200
    }
  };

  constructor() {
    this.initializeUserStorage();
  }

  // Inicializa almacenamiento para usuario actual
  private initializeUserStorage(): void {
    const currentUserId = this.getCurrentUserId();
    if (!currentUserId) return;

    const storageKey = `user_images_${currentUserId}`;
    const quotaKey = `user_quota_${currentUserId}`;
    
    if (!localStorage.getItem(storageKey)) {
      localStorage.setItem(storageKey, JSON.stringify([]));
    }
    
    if (!localStorage.getItem(quotaKey)) {
      const defaultQuota: UserStorageQuota = {
        userId: currentUserId,
        usedSpace: 0,
        maxSpace: this.QUOTA_LIMITS.FREE_USER.maxSpace,
        imageCount: 0,
        maxImages: this.QUOTA_LIMITS.FREE_USER.maxImages
      };
      localStorage.setItem(quotaKey, JSON.stringify(defaultQuota));
    }
  }

  // Obtiene ID del usuario actual (simulado)
  private getCurrentUserId(): string {
    // En producción vendría del servicio de autenticación
    return 'a1b2c3d4-0001-0001-0001-000000000001'; // Carlos
  }

  // Valida archivo antes de subir
  validateFile(file: File, userId?: string): { valid: boolean; error?: string } {
    const currentUserId = userId || this.getCurrentUserId();
    const quota = this.getUserQuota(currentUserId);
    
    // Validar tipo
    const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
    if (!validTypes.includes(file.type)) {
      return {
        valid: false,
        error: 'Solo se permiten imágenes (JPG, PNG, GIF, WebP)'
      };
    }

    // Validar tamaño individual
    if (file.size > 10 * 1024 * 1024) { // 10MB
      return {
        valid: false,
        error: 'La imagen no debe superar los 10MB'
      };
    }

    // Validar cuota de espacio
    if (quota.usedSpace + file.size > quota.maxSpace) {
      const usedMB = Math.round(quota.usedSpace / 1024 / 1024);
      const maxMB = Math.round(quota.maxSpace / 1024 / 1024);
      return {
        valid: false,
        error: `Espacio insuficiente. Usado: ${usedMB}MB / ${maxMB}MB`
      };
    }

    // Validar límite de imágenes
    if (quota.imageCount >= quota.maxImages) {
      return {
        valid: false,
        error: `Límite de imágenes alcanzado: ${quota.maxImages} imágenes`
      };
    }

    return { valid: true };
  }

  // Simula subida a cloud storage (en producción sería AWS S3, Cloudinary, etc.)
  async uploadImage(file: File, userId?: string): Promise<UserImage> {
    const currentUserId = userId || this.getCurrentUserId();
    const validation = this.validateFile(file, currentUserId);
    
    if (!validation.valid) {
      throw new Error(validation.error);
    }

    try {
      // Convertir a base64 para simulación
      const base64 = await this.fileToBase64(file);
      
      // Crear objeto de imagen
      const image: UserImage = {
        id: this.generateImageId(),
        userId: currentUserId,
        fileName: this.generateFileName(file.name),
        originalName: file.name,
        fileSize: file.size,
        mimeType: file.type,
        url: `data:${file.type};base64,${base64}`, // Simulación de URL
        uploadedAt: new Date().toISOString(),
        isDefault: false
      };

      // Guardar en localStorage del usuario
      await this.saveUserImage(image);
      
      // Actualizar cuota
      await this.updateUserQuota(currentUserId, file.size, 1);
      
      return image;
      
    } catch (error) {
      console.error('Error al subir imagen:', error);
      throw new Error('No se pudo subir la imagen');
    }
  }

  // Obtiene imágenes del usuario actual
  getUserImages(userId?: string): UserImage[] {
    const currentUserId = userId || this.getCurrentUserId();
    const storageKey = `user_images_${currentUserId}`;
    const images = JSON.parse(localStorage.getItem(storageKey) || '[]');
    return images.sort((a: UserImage, b: UserImage) => 
      new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime()
    );
  }

  // Obtiene cuota del usuario
  getUserQuota(userId?: string): UserStorageQuota {
    const currentUserId = userId || this.getCurrentUserId();
    const quotaKey = `user_quota_${currentUserId}`;
    return JSON.parse(localStorage.getItem(quotaKey) || '{}');
  }

  // Elimina imagen del usuario
  async deleteUserImage(imageId: string, userId?: string): Promise<void> {
    const currentUserId = userId || this.getCurrentUserId();
    const storageKey = `user_images_${currentUserId}`;
    const images = JSON.parse(localStorage.getItem(storageKey) || '[]');
    
    const imageIndex = images.findIndex((img: UserImage) => img.id === imageId);
    if (imageIndex === -1) {
      throw new Error('Imagen no encontrada');
    }

    const deletedImage = images[imageIndex];
    images.splice(imageIndex, 1);
    
    localStorage.setItem(storageKey, JSON.stringify(images));
    
    // Actualizar cuota (restar espacio y contador)
    await this.updateUserQuota(currentUserId, -deletedImage.fileSize, -1);
  }

  // Establece imagen como default
  async setDefaultImage(imageId: string, userId?: string): Promise<void> {
    const currentUserId = userId || this.getCurrentUserId();
    const storageKey = `user_images_${currentUserId}`;
    const images = JSON.parse(localStorage.getItem(storageKey) || '[]');
    
    // Quitar default a todas
    images.forEach((img: UserImage) => img.isDefault = false);
    
    // Establecer nueva default
    const targetImage = images.find((img: UserImage) => img.id === imageId);
    if (targetImage) {
      targetImage.isDefault = true;
      localStorage.setItem(storageKey, JSON.stringify(images));
    }
  }

  // Obtiene imagen default del usuario
  getDefaultImage(userId?: string): UserImage | null {
    const images = this.getUserImages(userId);
    return images.find(img => img.isDefault) || null;
  }

  // Métodos privados
  private async fileToBase64(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        const result = reader.result as string;
        resolve(result.split(',')[1]);
      };
      reader.onerror = reject;
    });
  }

  private generateImageId(): string {
    return `img_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`;
  }

  private generateFileName(originalName: string): string {
    const timestamp = Date.now();
    const random = Math.random().toString(36).substring(2, 8);
    const extension = originalName.split('.').pop();
    return `parcela_${timestamp}_${random}.${extension}`;
  }

  private async saveUserImage(image: UserImage): Promise<void> {
    const currentUserId = this.getCurrentUserId();
    const storageKey = `user_images_${currentUserId}`;
    const images = JSON.parse(localStorage.getItem(storageKey) || '[]');
    images.push(image);
    localStorage.setItem(storageKey, JSON.stringify(images));
  }

  private async updateUserQuota(userId: string, spaceDelta: number, countDelta: number): Promise<void> {
    const quotaKey = `user_quota_${userId}`;
    const quota = JSON.parse(localStorage.getItem(quotaKey) || '{}');
    
    quota.usedSpace = Math.max(0, quota.usedSpace + spaceDelta);
    quota.imageCount = Math.max(0, quota.imageCount + countDelta);
    
    localStorage.setItem(quotaKey, JSON.stringify(quota));
  }

  // Utilidades
  formatFileSize(bytes: number): string {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  }

  getQuotaPercentage(userId?: string): number {
    const quota = this.getUserQuota(userId);
    return Math.round((quota.usedSpace / quota.maxSpace) * 100);
  }
}
