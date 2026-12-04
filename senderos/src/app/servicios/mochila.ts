import { Injectable, computed, signal } from '@angular/core';

export interface ObjetoMochila { nombre: string; listo: boolean; }

@Injectable({ providedIn: 'root' })
export class Mochila {
  private readonly elementos = signal<ObjetoMochila[]>([
    { nombre: 'Agua', listo: false }, { nombre: 'Linterna', listo: false }, { nombre: 'Botiquín', listo: true }
  ]);
  readonly lista = this.elementos.asReadonly();
  readonly faltan = computed(() => this.elementos().filter(o => !o.listo).length);
  agregar(nombre: string): void {
    const limpio = nombre.trim();
    if (limpio && !this.elementos().some(o => o.nombre.toLowerCase() === limpio.toLowerCase())) {
      this.elementos.update(actual => [...actual, { nombre: limpio, listo: false }]);
    }
  }
  marcar(nombre: string): void {
    this.elementos.update(actual => actual.map(o => o.nombre === nombre ? { ...o, listo: true } : o));
  }
}
