import { Refugio } from '../modelos/refugio';

export const REFUGIOS: Refugio[] = [
  { id: 'refugio-condor', nombre: 'Refugio Alto del Cóndor', capacidad: 12, senderoId: 'laguna-condor', tieneAgua: true, servicios: ['camas', 'baños'] },
  { id: 'refugio-canon', nombre: 'Refugio Piedra Grande', capacidad: 8, senderoId: 'canon-viento', tieneAgua: false, servicios: ['camas', 'cocina'] }
];
