import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { Refugio } from '../../modelos/refugio';

@Component({
  selector: 'app-tarjeta-refugio',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <article class="panel">
      <h3>{{ refugio().nombre }}</h3>
      <p>Capacidad: {{ refugio().capacidad }} personas</p>
      @if (refugio().tieneAgua) { <span class="etiqueta">Con agua</span> }
      <ul>
        @for (sv of refugio().servicios; track sv) { <li>{{ sv }}</li> }
        @empty { <li>Sin servicios</li> }
      </ul>
      <button type="button" (click)="reservar.emit(refugio().id)">Reservar</button>
    </article>
  `
})
export class TarjetaRefugio {
  readonly refugio = input.required<Refugio>();
  readonly reservar = output<string>();
}
