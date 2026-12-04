import { Injectable, computed, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class Favoritos {
  private readonly ids = signal<string[]>([]);
  readonly lista = this.ids.asReadonly();
  readonly total = computed(() => this.ids().length);
  contiene(id: string): boolean { return this.ids().includes(id); }
  alternar(id: string): void {
    this.ids.update(actual => actual.includes(id) ? actual.filter(x => x !== id) : [...actual, id]);
  }
  quitar(id: string): void { this.ids.update(actual => actual.filter(x => x !== id)); }
}
