import { Injectable, signal } from '@angular/core';
import { SENDEROS } from '../datos/senderos';
import { Sendero } from '../modelos/sendero';

@Injectable({ providedIn: 'root' })
export class Catalogo {
  private readonly datos = signal<Sendero[]>(SENDEROS);
  readonly senderos = this.datos.asReadonly();
  obtener(id: string): Sendero | undefined { return this.datos().find(s => s.id === id); }
}
