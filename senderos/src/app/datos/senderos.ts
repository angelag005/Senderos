import { Sendero } from '../modelos/sendero';

export const SENDEROS: Sendero[] = [
  { id: 'laguna-condor', nombre: 'Laguna del Cóndor', region: 'Salento', distanciaKm: 8.4, duracionHoras: 3.5, dificultad: 'media', descripcion: 'Un ascenso entre bosque altoandino hasta una laguna rodeada de montañas.', altitudMsnm: 3250, destacado: true },
  { id: 'cascada-escondida', nombre: 'Cascada Escondida', region: 'Filandia', distanciaKm: 4.2, duracionHoras: 1.8, dificultad: 'baja', descripcion: 'Un recorrido corto por bosque húmedo con una cascada al final.', altitudMsnm: 1980, destacado: true },
  { id: 'canon-viento', nombre: 'Cañón del Viento', region: 'Calarcá', distanciaKm: 12.6, duracionHoras: 5.2, dificultad: 'alta', descripcion: 'Un sendero exigente con miradores naturales y fuertes cambios de clima.', altitudMsnm: 3480, destacado: true },
  { id: 'mirador-niebla', nombre: 'Mirador de la Niebla', region: 'Circasia', distanciaKm: 6.1, duracionHoras: 2.6, dificultad: 'media', descripcion: 'Camino panorámico entre cafetales y fragmentos de bosque.', altitudMsnm: 2420 }
];
