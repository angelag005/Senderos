import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class Recientes {
  private readonly ids = signal<string[]>([]);
  readonly lista = this.ids.asReadonly();
  registrar(id: string): void { this.ids.update(actual => [id, ...actual.filter(x => x !== id)].slice(0, 5)); }
}
