import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { Refugios } from '../../../servicios/refugios';

@Component({
  standalone: true, changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="panel">
      <h2>Resumen y preparación</h2><p>Consulta el clima antes de salir, lleva agua suficiente y comparte tu itinerario.</p>
      <h3>Refugios cercanos</h3>
      @if (refugios.cargando()) { <p role="status">Cargando refugios…</p> }
      @else if (refugios.error()) { <p class="error">No pudimos cargar los refugios. Intenta nuevamente.</p><button type="button" (click)="refugios.recargar()">Reintentar</button> }
      @else {
        @for (r of refugios.porSendero(id()); track r.id) {
          <article><strong>{{ r.nombre }}</strong> · Capacidad {{ r.capacidad }} · {{ r.tieneAgua ? 'Tiene agua' : 'No tiene agua' }}</article>
        } @empty { <p>No hay refugios registrados para este sendero.</p> }
      }
    </section>
  `
})
export class Resumen {
  readonly id = input.required<string>();
  protected readonly refugios = inject(Refugios);
}
