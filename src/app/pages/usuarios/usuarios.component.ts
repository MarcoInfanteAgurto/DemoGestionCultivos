import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DataService } from '../../services/data.service';
import { Usuario } from '../../models/data.models';

@Component({
  selector: 'app-usuarios',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './usuarios.component.html',
  styleUrl: './usuarios.component.scss'
})
export class UsuariosComponent {
  usuarios: Usuario[] = [];
  filteredUsuarios: Usuario[] = [];
  searchTerm = '';
  selectedRole = 'todos';
  showAddModal = false;
  showEditModal = false;
  selectedUsuario: Usuario | null = null;

  // Form data for new/edit user
  formData = {
    nombre: '',
    apellido: '',
    email: '',
    telefono: '',
    rol: 'agricultor',
    password: '',
    activo: true,
    fotoPerfil: null as string | null
  };
  
  selectedImageUrl: string = '';

  constructor(private dataService: DataService) {
    this.loadUsuarios();
  }

  loadUsuarios() {
    this.usuarios = this.dataService.getUsuarios();
    this.applyFilters();
  }

  applyFilters() {
    this.filteredUsuarios = this.usuarios.filter(usuario => {
      const matchesSearch = usuario.nombre.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
                           usuario.apellido.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
                           usuario.email.toLowerCase().includes(this.searchTerm.toLowerCase());
      
      const matchesRole = this.selectedRole === 'todos' || usuario.rol === this.selectedRole;
      
      return matchesSearch && matchesRole;
    });
  }

  onSearchChange() {
    this.applyFilters();
  }

  onRoleChange() {
    this.applyFilters();
  }

  openAddModal() {
    this.showAddModal = true;
    this.resetForm();
  }

  openEditModal(usuario: Usuario) {
    this.selectedUsuario = usuario;
    this.formData = {
      nombre: usuario.nombre,
      apellido: usuario.apellido,
      email: usuario.email,
      telefono: usuario.telefono,
      rol: usuario.rol,
      password: '',
      activo: usuario.activo,
      fotoPerfil: usuario.fotoPerfil
    };
    this.selectedImageUrl = usuario.fotoPerfil || '';
    this.showEditModal = true;
  }

  closeModals() {
    this.showAddModal = false;
    this.showEditModal = false;
    this.selectedUsuario = null;
    this.resetForm();
  }

  resetForm() {
    this.formData = {
      nombre: '',
      apellido: '',
      email: '',
      telefono: '',
      rol: 'agricultor',
      password: '',
      activo: true,
      fotoPerfil: null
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
      this.formData.fotoPerfil = imageUrl;
    }
    
    input.value = '';
  }

  removeSelectedImage(): void {
    this.selectedImageUrl = '';
    this.formData.fotoPerfil = null;
  }

  addUsuario() {
    const newUsuario = this.dataService.addUsuario({
      nombre: this.formData.nombre,
      apellido: this.formData.apellido,
      email: this.formData.email,
      telefono: this.formData.telefono,
      rol: this.formData.rol,
      fotoPerfil: this.formData.fotoPerfil,
      activo: this.formData.activo
    });

    this.loadUsuarios();
    this.closeModals();
  }

  updateUsuario() {
    if (!this.selectedUsuario) return;

    this.dataService.updateUsuario(this.selectedUsuario.id, {
      nombre: this.formData.nombre,
      apellido: this.formData.apellido,
      email: this.formData.email,
      telefono: this.formData.telefono,
      rol: this.formData.rol,
      fotoPerfil: this.formData.fotoPerfil,
      activo: this.formData.activo
    });

    this.loadUsuarios();
    this.closeModals();
  }

  deleteUsuario(usuario: Usuario) {
    if (confirm(`¿Está seguro de eliminar al usuario ${usuario.nombre} ${usuario.apellido}?`)) {
      this.dataService.deleteUsuario(usuario.id);
      this.loadUsuarios();
    }
  }

  toggleUsuarioStatus(usuario: Usuario) {
    this.dataService.toggleUsuarioStatus(usuario.id);
    this.loadUsuarios();
  }

  getRoleBadgeClass(rol: string): string {
    switch (rol) {
      case 'admin':
        return 'badge-admin';
      case 'agricultor':
        return 'badge-agricultor';
      default:
        return 'badge-default';
    }
  }

  getRoleLabel(rol: string): string {
    switch (rol) {
      case 'admin':
        return 'Administrador';
      case 'agricultor':
        return 'Agricultor';
      default:
        return rol;
    }
  }

  formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-PE', { 
      day: '2-digit', 
      month: 'short', 
      year: 'numeric' 
    });
  }
}
