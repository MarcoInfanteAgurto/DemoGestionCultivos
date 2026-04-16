import { Injectable } from '@angular/core';
import {
  Usuario, Parcela, Cultivo, RiegoConfig, Siembra,
  Actividad, SeguimientoFoto, NotaCultivo, EventoCalendario,
  Notificacion, ClimaRegistro
} from '../models/data.models';

@Injectable({ providedIn: 'root' })
export class DataService {

  // ── USUARIOS ──────────────────────────────────────────────
  private usuarios: Usuario[] = [
    {
      id: 'a1b2c3d4-0001-0001-0001-000000000001', 
      nombre: 'Carlos', apellido: 'Quispe Mamani',
      email: 'carlos.quispe@agrogest.pe', telefono: '987654321',
      rol: 'agricultor', fotoPerfil: 'assets/images/carlos.png',
      activo: true, createdAt: '2025-01-10T08:00:00'
    },
    {
      id: 'a1b2c3d4-0001-0001-0001-000000000002', 
      nombre: 'Rosa', apellido: 'Flores Huamán',
      email: 'rosa.flores@agrogest.pe', telefono: '976543210',
      rol: 'agricultor', fotoPerfil: 'assets/images/rosa.png',
      activo: true, createdAt: '2025-02-05T09:30:00'
    },
    {
      id: 'a1b2c3d4-0001-0001-0001-000000000003', 
      nombre: 'Jorge', apellido: 'Medina Torres',
      email: 'jorge.medina@agrogest.pe', telefono: '965432109',
      rol: 'admin', fotoPerfil: 'assets/images/carlos.png',
      activo: true, createdAt: '2025-01-01T00:00:00'
    }
  ];

  // ── PARCELAS ──────────────────────────────────────────────
  private parcelas: Parcela[] = [
    {
      id: 'a1b2c3d4-0002-0001-0001-000000000001',
      usuarioId: 'a1b2c3d4-0001-0001-0001-000000000001',
      nombre: 'Parcela Norte A',
      areaHectareas: 4.50,
      tipoSuelo: 'Franco-arcilloso',
      estado: 'En crecimiento',
      cultivoActualId: 'a1b2c3d4-0003-0001-0001-000000000001',
      latitud: -13.53261200,
      longitud: -76.13084500,
      imagenMapa: 'assets/images/campo_maiz.png',
      createdAt: '2025-02-01T09:00:00'
    },
    {
      id: 'a1b2c3d4-0002-0001-0001-000000000002',
      usuarioId: 'a1b2c3d4-0001-0001-0001-000000000001',
      nombre: 'Parcela Sur B',
      areaHectareas: 2.80,
      tipoSuelo: 'Arenoso',
      estado: 'Disponible',
      cultivoActualId: null,
      latitud: -13.54100000,
      longitud: -76.12900000,
      imagenMapa: 'https://storage.agrogest.pe/mapas/parcela-sur-b.jpg',
      createdAt: '2025-02-01T09:30:00'
    },
    {
      id: 'a1b2c3d4-0002-0001-0001-000000000003',
      usuarioId: 'a1b2c3d4-0001-0001-0001-000000000002',
      nombre: 'Parcela Este C',
      areaHectareas: 6.00,
      tipoSuelo: 'Franco profundo',
      estado: 'En descanso',
      cultivoActualId: null,
      latitud: -13.52800000,
      longitud: -76.14200000,
      imagenMapa: 'https://storage.agrogest.pe/mapas/parcela-este-c.jpg',
      createdAt: '2025-03-10T10:00:00'
    }
  ];

  // ── CULTIVOS ──────────────────────────────────────────────
  private cultivos: Cultivo[] = [
    {
      id: 'a1b2c3d4-0003-0001-0001-000000000001',
      nombre: 'Maíz',
      variedad: 'Híbrido DK7500',
      imagen: 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=600',
      diasCrecimientoMin: 90,
      diasCrecimientoMax: 120,
      nivelRiego: 'Alto',
      tipoSueloIdeal: 'Franco-arcilloso',
      temporada: 'Primavera-Verano',
      categoria: 'Cereal',
      activo: true,
      createdAt: '2025-01-05T00:00:00'
    },
    {
      id: 'a1b2c3d4-0003-0001-0001-000000000002',
      nombre: 'Trigo',
      variedad: 'Variedad INIA 411',
      imagen: 'https://images.unsplash.com/photo-1574323347407-2856f4d1e25e?w=600',
      diasCrecimientoMin: 120,
      diasCrecimientoMax: 150,
      nivelRiego: 'Medio',
      tipoSueloIdeal: 'Franco-arcilloso',
      temporada: 'Otoño-Invierno',
      categoria: 'Cereal',
      activo: true,
      createdAt: '2025-01-05T00:00:00'
    },
    {
      id: 'a1b2c3d4-0003-0001-0001-000000000003',
      nombre: 'Tomate',
      variedad: 'Roma VF',
      imagen: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=600',
      diasCrecimientoMin: 70,
      diasCrecimientoMax: 90,
      nivelRiego: 'Muy Alto',
      tipoSueloIdeal: 'Franco profundo',
      temporada: 'Primavera-Verano',
      categoria: 'Hortaliza',
      activo: true,
      createdAt: '2025-01-05T00:00:00'
    },
    {
      id: 'a1b2c3d4-0003-0001-0001-000000000004',
      nombre: 'Papa',
      variedad: 'Canchán',
      imagen: 'https://images.unsplash.com/photo-1518977676601-b53f02bad67b?w=600',
      diasCrecimientoMin: 90,
      diasCrecimientoMax: 120,
      nivelRiego: 'Medio',
      tipoSueloIdeal: 'Franco-arenoso',
      temporada: 'Invierno',
      categoria: 'Tubérculo',
      activo: true,
      createdAt: '2025-01-05T00:00:00'
    }
  ];

  // ── SIEMBRAS ──────────────────────────────────────────────
  private siembras: Siembra[] = [
    {
      id: 'a1b2c3d4-0004-0001-0001-000000000001',
      parcelaId: 'a1b2c3d4-0002-0001-0001-000000000001',
      cultivoId: 'a1b2c3d4-0003-0001-0001-000000000001',
      usuarioId: 'a1b2c3d4-0001-0001-0001-000000000001',
      fechaSiembra: '2025-03-15',
      fechaCosechaEstimada: '2025-07-10',
      fechaCosechaReal: null,
      progresoPorcentaje: 68.00,
      etapaActual: 'Crecimiento',
      areaSembradaHa: 4.50,
      densidadPlantasHa: 55000,
      estado: 'Activa',
      createdAt: '2025-03-15T07:00:00'
    },
    {
      id: 'a1b2c3d4-0004-0001-0001-000000000002',
      parcelaId: 'a1b2c3d4-0002-0001-0001-000000000002',
      cultivoId: 'a1b2c3d4-0003-0001-0001-000000000003',
      usuarioId: 'a1b2c3d4-0001-0001-0001-000000000001',
      fechaSiembra: '2025-05-20',
      fechaCosechaEstimada: '2025-08-18',
      fechaCosechaReal: null,
      progresoPorcentaje: 22.00,
      etapaActual: 'Germinacion',
      areaSembradaHa: 2.80,
      densidadPlantasHa: 40000,
      estado: 'Activa',
      createdAt: '2025-05-20T07:30:00'
    },
    {
      id: 'a1b2c3d4-0004-0001-0001-000000000003',
      parcelaId: 'a1b2c3d4-0002-0001-0001-000000000003',
      cultivoId: 'a1b2c3d4-0003-0001-0001-000000000002',
      usuarioId: 'a1b2c3d4-0001-0001-0001-000000000002',
      fechaSiembra: '2024-10-01',
      fechaCosechaEstimada: '2025-03-01',
      fechaCosechaReal: '2025-03-05',
      progresoPorcentaje: 100.00,
      etapaActual: 'Cosecha',
      areaSembradaHa: 6.00,
      densidadPlantasHa: 300,
      estado: 'Finalizada',
      createdAt: '2024-10-01T06:00:00'
    }
  ];

  // ── RIEGO CONFIG ──────────────────────────────────────────────
  private riegoConfigs: RiegoConfig[] = [
    {
      id: 'a1b2c3d4-0008-0001-0001-000000000001',
      siembraId: 'a1b2c3d4-0004-0001-0001-000000000001',
      ultimoRiego: '2025-06-10T06:30:00',
      proximoRiego: '2025-06-13T06:30:00',
      frecuenciaDias: 3,
      humedadSueloPct: 42.50,
      updatedAt: '2025-06-10T06:30:00'
    },
    {
      id: 'a1b2c3d4-0008-0001-0001-000000000002',
      siembraId: 'a1b2c3d4-0004-0001-0001-000000000002',
      ultimoRiego: '2025-06-11T07:00:00',
      proximoRiego: '2025-06-12T07:00:00',
      frecuenciaDias: 1,
      humedadSueloPct: 65.00,
      updatedAt: '2025-06-11T07:00:00'
    },
    {
      id: 'a1b2c3d4-0008-0001-0001-000000000003',
      siembraId: 'a1b2c3d4-0004-0001-0001-000000000003',
      ultimoRiego: null,
      proximoRiego: '2025-06-14T06:00:00',
      frecuenciaDias: 4,
      humedadSueloPct: null,
      updatedAt: '2025-06-12T00:00:00'
    }
  ];

  // ── ACTIVIDADES ──────────────────────────────────────────────
  private actividades: Actividad[] = [
    {
      id: 'a1b2c3d4-0005-0001-0001-000000000001',
      parcelaId: 'a1b2c3d4-0002-0001-0001-000000000001',
      siembraId: 'a1b2c3d4-0004-0001-0001-000000000001',
      usuarioId: 'a1b2c3d4-0001-0001-0001-000000000001',
      tipo: 'Riego',
      descripcion: 'Riego por goteo completado en sector norte. Duración: 3 horas. Caudal: 2.5 L/h por emisor.',
      fechaActividad: '2025-06-10T06:30:00',
      createdAt: '2025-06-10T06:35:00'
    },
    {
      id: 'a1b2c3d4-0005-0001-0001-000000000002',
      parcelaId: 'a1b2c3d4-0002-0001-0001-000000000001',
      siembraId: 'a1b2c3d4-0004-0001-0001-000000000001',
      usuarioId: 'a1b2c3d4-0001-0001-0001-000000000001',
      tipo: 'Fumigacion',
      descripcion: 'Aplicación preventiva de fungicida contra roya. Producto: Mancozeb 80%. Dosis: 2.5 kg/ha.',
      fechaActividad: '2025-06-05T07:00:00',
      createdAt: '2025-06-05T07:10:00'
    },
    {
      id: 'a1b2c3d4-0005-0001-0001-000000000003',
      parcelaId: 'a1b2c3d4-0002-0001-0001-000000000001',
      siembraId: 'a1b2c3d4-0004-0001-0001-000000000001',
      usuarioId: 'a1b2c3d4-0001-0001-0001-000000000001',
      tipo: 'Fertilizacion',
      descripcion: 'Fertilización foliar con urea al 2% para corregir amarillamiento observado en hojas del sector sur.',
      fechaActividad: '2025-06-08T08:00:00',
      createdAt: '2025-06-08T08:15:00'
    },
    {
      id: 'a1b2c3d4-0005-0001-0001-000000000004',
      parcelaId: 'a1b2c3d4-0002-0001-0001-000000000003',
      siembraId: 'a1b2c3d4-0004-0001-0001-000000000003',
      usuarioId: 'a1b2c3d4-0001-0001-0001-000000000002',
      tipo: 'Cosecha',
      descripcion: 'Cosecha mecanizada completada. Rendimiento estimado: 4.2 toneladas por hectárea. Total: 25.2 t.',
      fechaActividad: '2025-03-05T06:00:00',
      createdAt: '2025-03-05T06:20:00'
    }
  ];

  // ── SEGUIMIENTO FOTOS ──────────────────────────────────────────────
  private seguimientoFotos: SeguimientoFoto[] = [
    {
      id: 'a1b2c3d4-0006-0001-0001-000000000001',
      siembraId: 'a1b2c3d4-0004-0001-0001-000000000001',
      usuarioId: 'a1b2c3d4-0001-0001-0001-000000000001',
      urlFoto: 'https://images.unsplash.com/photo-1599839619722-39751411ea63?w=500', 
      descripcion: 'Primeros brotes visibles — semana 1 tras la siembra',
      fechaFoto: '2025-03-22',
      createdAt: '2025-03-22T07:45:00'
    },
    {
      id: 'a1b2c3d4-0006-0001-0001-000000000002',
      siembraId: 'a1b2c3d4-0004-0001-0001-000000000001',
      usuarioId: 'a1b2c3d4-0001-0001-0001-000000000001',
      urlFoto: 'https://images.unsplash.com/photo-1601593768498-904c28e53f33?w=500',
      descripcion: 'Desarrollo de mazorca — semana 8, altura promedio 1.80 m',
      fechaFoto: '2025-05-10',
      createdAt: '2025-05-10T08:00:00'
    },
    {
      id: 'a1b2c3d4-0006-0001-0001-000000000003',
      siembraId: 'a1b2c3d4-0004-0001-0001-000000000001',
      usuarioId: 'a1b2c3d4-0001-0001-0001-000000000001',
      urlFoto: 'https://images.unsplash.com/photo-1595841696677-648934f8fb23?w=500',
      descripcion: 'Amarillamiento en hojas del sector sur — posible deficiencia de nitrógeno',
      fechaFoto: '2025-06-07',
      createdAt: '2025-06-07T09:30:00'
    }
  ];

  // ── NOTAS CULTIVO ──────────────────────────────────────────────
  private notasCultivo: NotaCultivo[] = [
    {
      id: 'a1b2c3d4-0007-0001-0001-000000000001',
      siembraId: 'a1b2c3d4-0004-0001-0001-000000000001',
      usuarioId: 'a1b2c3d4-0001-0001-0001-000000000001',
      contenido: 'Se observaron hojas con leve amarillamiento en el sector sur. Posible deficiencia de nitrógeno. Programar fertilización foliar para la próxima semana.',
      createdAt: '2025-06-08T16:00:00',
      updatedAt: '2025-06-08T16:00:00'
    },
    {
      id: 'a1b2c3d4-0007-0001-0001-000000000002',
      siembraId: 'a1b2c3d4-0004-0001-0001-000000000001',
      usuarioId: 'a1b2c3d4-0001-0001-0001-000000000001',
      contenido: 'Luego de fertilización foliar del 08-jun, el amarillamiento mejoró notablemente. Plantas en buen estado general. Continuar monitoreo semanal.',
      createdAt: '2025-06-08T16:00:00',
      updatedAt: '2025-06-12T10:00:00'
    },
    {
      id: 'a1b2c3d4-0007-0001-0001-000000000003',
      siembraId: 'a1b2c3d4-0004-0001-0001-000000000002',
      usuarioId: 'a1b2c3d4-0001-0001-0001-000000000001',
      contenido: 'Temperatura nocturna bajó a 8°C. Evaluar instalación de cortavientos en el perímetro oeste antes de la siguiente semana.',
      createdAt: '2025-06-11T19:00:00',
      updatedAt: '2025-06-11T19:00:00'
    }
  ];

  // ── EVENTOS CALENDARIO ──────────────────────────────────────────────
  private eventosCalendario: EventoCalendario[] = [
    {
      id: 'a1b2c3d4-0009-0001-0001-000000000001',
      usuarioId: 'a1b2c3d4-0001-0001-0001-000000000001',
      parcelaId: 'a1b2c3d4-0002-0001-0001-000000000001',
      siembraId: 'a1b2c3d4-0004-0001-0001-000000000001',
      titulo: 'Maíz',
      tipo: 'Cosecha',
      fechaInicio: '2026-04-10',
      fechaFin: '2026-04-12',
      color: '#22c55e',
      createdAt: '2025-03-15T07:00:00'
    },
    {
      id: 'a1b2c3d4-0009-0001-0001-000000000002',
      usuarioId: 'a1b2c3d4-0001-0001-0001-000000000001',
      parcelaId: 'a1b2c3d4-0002-0001-0001-000000000001',
      siembraId: 'a1b2c3d4-0004-0001-0001-000000000001',
      titulo: 'Trigo',
      tipo: 'Siembra',
      fechaInicio: '2026-04-08',
      fechaFin: null,
      color: '#22c55e',
      createdAt: '2025-06-10T06:35:00'
    },
    {
      id: 'a1b2c3d4-0009-0001-0001-000000000003',
      usuarioId: 'a1b2c3d4-0001-0001-0001-000000000002',
      parcelaId: 'a1b2c3d4-0002-0001-0001-000000000003',
      siembraId: null,
      titulo: 'Arroz',
      tipo: 'Cosecha',
      fechaInicio: '2026-04-15',
      fechaFin: '2026-04-20',
      color: '#f59e0b',
      createdAt: '2025-06-11T11:00:00'
    },
    {
      id: 'a1b2c3d4-0009-0001-0001-000000000005',
      usuarioId: 'a1b2c3d4-0001-0001-0001-000000000001',
      parcelaId: 'a1b2c3d4-0002-0001-0001-000000000001',
      siembraId: 'a1b2c3d4-0004-0001-0001-000000000001',
      titulo: 'Riego',
      tipo: 'Riego',
      fechaInicio: '2026-04-15',
      fechaFin: null,
      color: '#3b82f6',
      createdAt: '2025-06-12T09:00:00'
    },
    {
      id: 'a1b2c3d4-0009-0001-0001-000000000006',
      usuarioId: 'a1b2c3d4-0001-0001-0001-000000000001',
      parcelaId: 'a1b2c3d4-0002-0001-0001-000000000001',
      siembraId: 'a1b2c3d4-0004-0001-0001-000000000001',
      titulo: 'Fumigación',
      tipo: 'Fumigación',
      fechaInicio: '2026-04-15',
      fechaFin: null,
      color: '#a855f7',
      createdAt: '2025-06-12T10:00:00'
    },
    {
      id: 'a1b2c3d4-0009-0001-0001-000000000007',
      usuarioId: 'a1b2c3d4-0001-0001-0001-000000000001',
      parcelaId: 'a1b2c3d4-0002-0001-0001-000000000001',
      siembraId: 'a1b2c3d4-0004-0001-0001-000000000001',
      titulo: 'Fertilización',
      tipo: 'Fertilización',
      fechaInicio: '2026-04-15',
      fechaFin: null,
      color: '#ec4899',
      createdAt: '2025-06-12T11:00:00'
    }
  ];

  // ── NOTIFICACIONES ──────────────────────────────────────────────
  private notificaciones: Notificacion[] = [
    {
      id: 'a1b2c3d4-0010-0001-0001-000000000001',
      usuarioId: 'a1b2c3d4-0001-0001-0001-000000000001',
      tipo: 'Riego',
      titulo: 'Riego urgente — Parcela Norte A',
      mensaje: 'La humedad del suelo bajó al 28%. Se recomienda riego inmediato para evitar estrés hídrico en la etapa de crecimiento activo.',
      leida: false,
      prioridad: 'Urgente',
      parcelaId: 'a1b2c3d4-0002-0001-0001-000000000001',
      createdAt: '2025-06-11T06:00:00'
    },
    {
      id: 'a1b2c3d4-0010-0001-0001-000000000002',
      usuarioId: 'a1b2c3d4-0001-0001-0001-000000000001',
      tipo: 'Clima',
      titulo: 'Alerta de helada — próximas 48 horas',
      mensaje: 'Se pronostican temperaturas de 2°C para la madrugada del 13 de junio. Considere cobertura protectora en cultivos en etapa de germinación.',
      leida: false,
      prioridad: 'Alta',
      parcelaId: 'a1b2c3d4-0002-0001-0001-000000000002',
      createdAt: '2025-06-11T18:00:00'
    },
    {
      id: 'a1b2c3d4-0010-0001-0001-000000000003',
      usuarioId: 'a1b2c3d4-0001-0001-0001-000000000001',
      tipo: 'Cosecha',
      titulo: 'Cosecha estimada en 30 días — Maíz Norte A',
      mensaje: 'El cultivo de Maíz en Parcela Norte A alcanzará su fecha estimada de cosecha el 10 de julio. Planifique la logística con anticipación.',
      leida: true,
      prioridad: 'Media',
      parcelaId: 'a1b2c3d4-0002-0001-0001-000000000001',
      createdAt: '2025-06-10T08:00:00'
    }
  ];

  // ── CLIMA REGISTROS ──────────────────────────────────────────────
  private climaRegistros: ClimaRegistro[] = [
    {
      id: 'a1b2c3d4-0011-0001-0001-000000000001',
      parcelaId: 'a1b2c3d4-0002-0001-0001-000000000001',
      temperatura: 24.30,
      humedad: 65.00,
      vientoKmh: 12.50,
      lluviaMm: 0.00,
      condicion: 'Parcialmente nublado',
      horasSol: 6.5,
      uvIndex: 'Moderado',
      registradoEn: '2025-06-11T12:00:00'
    },
    {
      id: 'a1b2c3d4-0011-0001-0001-000000000002',
      parcelaId: 'a1b2c3d4-0002-0001-0001-000000000001',
      temperatura: 17.80,
      humedad: 88.00,
      vientoKmh: 22.00,
      lluviaMm: 14.50,
      condicion: 'Lluvia moderada',
      horasSol: 1.0,
      uvIndex: 'Bajo',
      registradoEn: '2025-06-09T15:00:00'
    },
    {
      id: 'a1b2c3d4-0011-0001-0001-000000000003',
      parcelaId: 'a1b2c3d4-0002-0001-0001-000000000002',
      temperatura: 3.20,
      humedad: 92.00,
      vientoKmh: 5.00,
      lluviaMm: 0.00,
      condicion: 'Despejado nocturno',
      horasSol: 0.0,
      uvIndex: 'Ninguno',
      registradoEn: '2025-06-13T03:00:00'
    }
  ];

  // ── GETTERS Y MÉTODOS SIMULADOS PARA COMPONENTES ──────────────

  getUsuarios(): Usuario[] { return this.usuarios; }
  getParcelas(): Parcela[] { return this.parcelas; }
  getCultivos(): Cultivo[] { return this.cultivos; }
  getSiembras(): Siembra[] { return this.siembras; }
  getActividades(): Actividad[] { return this.actividades; }
  getNotificaciones(): Notificacion[] { return this.notificaciones; }
  getEventosCalendario(): EventoCalendario[] { return this.eventosCalendario; }
  getClimaRegistros(): ClimaRegistro[] { return this.climaRegistros; }

  // Flujo: Convertir Evento en Actividad
  completarEvento(eventId: string): void {
    const idx = this.eventosCalendario.findIndex(e => e.id === eventId);
    if (idx > -1) {
      const evt = this.eventosCalendario[idx];
      this.eventosCalendario.splice(idx, 1);

      const nuevaActividad: Actividad = {
        id: 'a1b2c3d4-0005-0001-0001-' + Math.floor(Math.random() * 9999),
        parcelaId: evt.parcelaId,
        siembraId: evt.siembraId || '',
        usuarioId: evt.usuarioId,
        tipo: evt.tipo,
        descripcion: `Completado desde agenda: ${evt.titulo}`,
        fechaActividad: new Date().toISOString(),
        createdAt: new Date().toISOString()
      };
      
      this.actividades.unshift(nuevaActividad);
    }
  }

  // Flujo: Actividad Manual Espontánea
  registrarActividadManual(data: any): void {
    const nuevaActividad: Actividad = {
      id: 'a1b2c3d4-new-' + Math.floor(Math.random() * 9999),
      parcelaId: data.parcelaId,
      siembraId: '',
      usuarioId: this.getUsuarioActual().id,
      tipo: data.tipo,
      descripcion: data.descripcion || `Actividad manual registrada: ${data.tipo}`,
      fechaActividad: new Date().toISOString(),
      createdAt: new Date().toISOString()
    };
    this.actividades.unshift(nuevaActividad);
  }

  // Retorna el usuario principal (Agricultor mock)
  getUsuarioActual(): Usuario {
    return this.usuarios[0];
  }

  // --- MÉTODOS CRUD DE USUARIOS (Mocking DB) ---
  addUsuario(data: Partial<Usuario>): Usuario {
    const newId = 'a1b2c3d4-' + Math.floor(Math.random() * 10000) + '-1111';
    const newUsuario: Usuario = {
      id: newId,
      nombre: data.nombre || '',
      apellido: data.apellido || '',
      email: data.email || '',
      telefono: data.telefono || '',
      rol: data.rol || 'agricultor',
      fotoPerfil: data.fotoPerfil || null,
      activo: data.activo !== undefined ? data.activo : true,
      createdAt: new Date().toISOString()
    };
    this.usuarios.push(newUsuario);
    return newUsuario;
  }

  updateUsuario(id: string, data: Partial<Usuario>): Usuario | undefined {
    const user = this.usuarios.find(u => u.id === id);
    if (user) {
      Object.assign(user, data);
    }
    return user;
  }

  deleteUsuario(id: string): void {
    this.usuarios = this.usuarios.filter(u => u.id !== id);
  }

  toggleUsuarioStatus(id: string): void {
    const user = this.usuarios.find(u => u.id === id);
    if (user) {
      user.activo = !user.activo;
    }
  }
  // ---------------------------------------------

  getParcelasActivas(): number {
    return this.parcelas.filter(p => p.estado === 'En crecimiento').length;
  }

  getCosechasPendientes(): number {
    return this.siembras.filter(s => s.etapaActual === 'Cosecha' || s.etapaActual === 'Maduración').length;
  }

  getNotificacionesNoLeidas(): number {
    return this.notificaciones.filter(n => !n.leida).length;
  }

  // Obtiene una parcela por ID
  getParcelaById(id: string): Parcela | undefined {
    return this.parcelas.find(p => p.id === id);
  }

  // Obtiene un cultivo por ID
  getCultivoById(id: string): Cultivo | undefined {
    return this.cultivos.find(c => c.id === id);
  }

  // Obtener Siembra activa por parcela ID
  getSiembraActivaByParcelaId(parcelaId: string): Siembra | undefined {
    return this.siembras.find(s => s.parcelaId === parcelaId && (s.estado === 'Activa' || s.estado === 'Finalizada'));
  }

  // Helper para Componente de Parcelas
  getCultivoNombreForParcela(parcelaId: string): string {
    const siembra = this.getSiembraActivaByParcelaId(parcelaId);
    if (!siembra) return 'Ninguno';
    const cultivo = this.getCultivoById(siembra.cultivoId);
    return cultivo ? cultivo.nombre : 'Ninguno';
  }

  // Helper para Componente de Parcelas
  getProgresoForParcela(parcelaId: string): number {
    const siembra = this.getSiembraActivaByParcelaId(parcelaId);
    return siembra ? siembra.progresoPorcentaje : 0;
  }

  // Helper para el Timeline
  getActividadesRecientes(): Actividad[] {
    return this.actividades
      .sort((a, b) => new Date(b.fechaActividad).getTime() - new Date(a.fechaActividad).getTime())
      .slice(0, 5); // Últimas 5
  }

  // Obtiene la configuración de riego por siembra ID
  getRiegoConfigBySiembraId(siembraId: string): RiegoConfig | undefined {
    return this.riegoConfigs.find(r => r.siembraId === siembraId);
  }

  // Obtiene el registro de clima más reciente para una parcela
  getUltimoClimaByParcelaId(parcelaId: string): ClimaRegistro | undefined {
    const registros = this.climaRegistros.filter(c => c.parcelaId === parcelaId);
    if (registros.length === 0) return undefined;
    // Ordenar por fecha descendente
    return registros.sort((a, b) => new Date(b.registradoEn).getTime() - new Date(a.registradoEn).getTime())[0];
  }

  getFotosBySiembraId(siembraId: string): SeguimientoFoto[] {
    return this.seguimientoFotos.filter(f => f.siembraId === siembraId);
  }

  getNotasBySiembraId(siembraId: string): NotaCultivo[] {
    return this.notasCultivo.filter(n => n.siembraId === siembraId);
  }

  // Método simulado para subir una nota nueva
  addNotaCultivo(siembraId: string, usuarioId: string, contenido: string): void {
    const nuevaNota: NotaCultivo = {
      id: Math.random().toString(36).substr(2, 9),
      siembraId,
      usuarioId,
      contenido,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    this.notasCultivo.push(nuevaNota);
  }

  marcarNotificacionLeida(id: string): void {
    const noti = this.notificaciones.find(n => n.id === id);
    if (noti) {
      noti.leida = true;
    }
  }

  marcarTodasNotificacionesLeidas(): void {
    this.notificaciones.forEach(n => n.leida = true);
  }

  // --- MÉTODOS CRUD DE PARCELAS ---
  addParcela(data: Partial<Parcela>): Parcela {
    const newId = 'a1b2c3d4-parcela-' + Math.floor(Math.random() * 1000000);
    const newParcela: Parcela = {
      id: newId,
      usuarioId: this.getUsuarioActual().id,
      nombre: data.nombre || 'Nueva Parcela',
      areaHectareas: data.areaHectareas || 0,
      tipoSuelo: data.tipoSuelo || 'Franco-arcilloso',
      estado: data.estado || 'Disponible',
      cultivoActualId: data.cultivoActualId || null,
      latitud: data.latitud || 0,
      longitud: data.longitud || 0,
      imagenMapa: data.imagenMapa || 'assets/images/campo_maiz.png',
      createdAt: new Date().toISOString()
    };
    
    this.parcelas.unshift(newParcela); // Añadir al inicio para que se vea rápido
    return newParcela;
  }

  eliminarNotificacion(id: string): void {
    this.notificaciones = this.notificaciones.filter(n => n.id !== id);
  }
}
