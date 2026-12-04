export type Dificultad = 'baja' | 'media' | 'alta';
export interface Sendero {
  readonly id: string;
  nombre: string;
  region: string;
  distanciaKm: number;
  duracionHoras: number;
  dificultad: Dificultad;
  descripcion: string;
  altitudMsnm: number;
  destacado?: boolean;
}
