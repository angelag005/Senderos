import { Injectable, inject } from '@angular/core';
import { httpResource } from '@angular/common/http';
import { Refugio } from '../modelos/refugio';

@Injectable({ providedIn: 'root' })
export class Refugios {
  private readonly recurso = httpResource<Refugio[]>(() => '/datos/refugios.json', { defaultValue: [] });
  readonly datos = this.recurso.value;
  readonly cargando = this.recurso.isLoading;
  readonly error = this.recurso.error;
  readonly tieneValor = this.recurso.hasValue;
  porSendero(id: string): Refugio[] {
    return this.recurso.hasValue() ? this.recurso.value().filter(r => r.senderoId === id) : [];
  }
  recargar(): void { this.recurso.reload(); }
}
