import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { httpResource } from '@angular/common/http';
import { Opinion } from '../../../modelos/opinion';

@Component({
  standalone: true, changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="panel"><h2>Opiniones de caminantes</h2>
      @if (opiniones.isLoading()) { <p role="status">Cargando opiniones…</p> }
      @else if (opiniones.error()) { <p>Aún no hay opiniones de este sendero.</p><button type="button" (click)="opiniones.reload()">Reintentar</button> }
      @else if (opiniones.hasValue()) {
        @for (o of opiniones.value(); track $index) { <article><strong>{{ o.autor }}</strong> · {{ '★'.repeat(o.estrellas) }}<p>{{ o.texto }}</p></article> }
        @empty { <p>Sé la primera persona en opinar.</p> }
      }
    </section>
  `
})
export default class Opiniones {
  readonly id = input.required<string>();
  protected readonly opiniones = httpResource<Opinion[]>(() => `/datos/opiniones/${this.id()}.json`, { defaultValue: [] });
}
