import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Sendero } from '../../modelos/sendero';

@Component({
  selector: 'app-tarjeta-sendero',
  standalone: true,
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <article class="panel tarjeta">
      <div class="fila"><span class="etiqueta">{{ sendero().region }}</span><span class="muted">{{ sendero().distanciaKm }} km</span></div>
      <h2>{{ sendero().nombre }}</h2>
      <p>{{ sendero().descripcion }}</p>
      @switch (sendero().dificultad) {
        @case ('baja') { <span class="nivel baja">Dificultad baja</span> }
        @case ('media') { <span class="nivel media">Dificultad media</span> }
        @case ('alta') { <span class="nivel alta">Dificultad alta</span> }
        @default { <span class="nivel">Dificultad no definida</span> }
      }
      <p class="muted">{{ sendero().duracionHoras }} h · {{ sendero().altitudMsnm }} m s. n. m.</p>
      <div class="acciones">
        <a class="boton" [routerLink]="['/senderos', sendero().id]">Ver sendero</a>
        <button type="button" (click)="favorito.emit(sendero().id)">{{ esFavorito() ? 'Quitar favorito' : 'Guardar' }}</button>
      </div>
    </article>
  `,
  styles: [`.tarjeta{display:flex;flex-direction:column;gap:.4rem}.fila,.acciones{display:flex;justify-content:space-between;align-items:center;gap:.5rem}.nivel{font-size:.85rem;font-weight:700}.baja{color:#25804b}.media{color:#a56a00}.alta{color:#a52c35}`]
})
export class TarjetaSendero {
  readonly sendero = input.required<Sendero>();
  readonly esFavorito = input(false);
  readonly favorito = output<string>();
}
