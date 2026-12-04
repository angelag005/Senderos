import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class Config {
  private readonly betaActiva = signal(false);
  readonly beta = this.betaActiva.asReadonly();
  activarBeta(): void { this.betaActiva.set(true); }
  desactivarBeta(): void { this.betaActiva.set(false); }
}
