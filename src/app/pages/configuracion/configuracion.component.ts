import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DataService } from '../../services/data.service';
import { Usuario } from '../../models/data.models';

@Component({
  selector: 'app-configuracion',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './configuracion.component.html',
  styleUrl: './configuracion.component.scss'
})
export class ConfiguracionComponent {
  usuario!: Usuario;
  notificacionesActivas = true;
  alertasClima = true;
  recordatoriosRiego = true;

  constructor(private dataService: DataService) {
    this.usuario = this.dataService.getUsuarioActual();
  }
}
