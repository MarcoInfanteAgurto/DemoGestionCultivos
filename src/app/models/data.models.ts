export interface Usuario {
  id: string;
  nombre: string;
  apellido: string;
  email: string;
  telefono: string;
  rol: string;
  fotoPerfil: string | null;
  activo: boolean;
  createdAt: string;
}

export interface Parcela {
  id: string;
  usuarioId: string;
  nombre: string;
  areaHectareas: number;
  tipoSuelo: string;
  estado: 'En crecimiento' | 'Disponible' | 'En descanso' | 'En cosecha' | 'Sembrada' | 'Cosechada';
  cultivoActualId: string | null;
  latitud: number;
  longitud: number;
  imagenMapa: string;
  createdAt: string;
}

export interface Cultivo {
  id: string;
  nombre: string;
  variedad: string;
  imagen: string;
  diasCrecimientoMin: number;
  diasCrecimientoMax: number;
  nivelRiego: string;
  tipoSueloIdeal: string;
  temporada: string;
  categoria: string;
  activo: boolean;
  createdAt: string;
}

export interface RiegoConfig {
  id: string;
  siembraId: string;
  ultimoRiego: string | null;
  proximoRiego: string;
  frecuenciaDias: number;
  humedadSueloPct: number | null;
  updatedAt: string;
}

export interface Siembra {
  id: string;
  parcelaId: string;
  cultivoId: string;
  usuarioId: string;
  fechaSiembra: string;
  fechaCosechaEstimada: string;
  fechaCosechaReal: string | null;
  progresoPorcentaje: number;
  etapaActual: string;
  areaSembradaHa: number;
  densidadPlantasHa: number;
  estado: 'Activa' | 'Finalizada' | 'Cancelada';
  createdAt: string;
}

export interface Actividad {
  id: string;
  parcelaId: string;
  siembraId: string;
  usuarioId: string;
  tipo: string;
  descripcion: string;
  fechaActividad: string;
  createdAt: string;
}

export interface SeguimientoFoto {
  id: string;
  siembraId: string;
  usuarioId: string;
  urlFoto: string;
  descripcion: string;
  fechaFoto: string;
  createdAt: string;
}

export interface NotaCultivo {
  id: string;
  siembraId: string;
  usuarioId: string;
  contenido: string;
  createdAt: string;
  updatedAt: string;
}

export interface EventoCalendario {
  id: string;
  usuarioId: string;
  parcelaId: string;
  siembraId: string | null;
  titulo: string;
  tipo: string;
  fechaInicio: string;
  fechaFin: string | null;
  color: string;
  createdAt: string;
}

export interface Notificacion {
  id: string;
  usuarioId: string;
  tipo: string;
  titulo: string;
  mensaje: string;
  leida: boolean;
  prioridad: string;
  parcelaId: string;
  createdAt: string;
}

export interface ClimaRegistro {
  id: string;
  parcelaId: string;
  temperatura: number;
  humedad: number;
  vientoKmh: number;
  lluviaMm: number;
  condicion: string;
  horasSol: number;
  uvIndex: string;
  registradoEn: string;
}
