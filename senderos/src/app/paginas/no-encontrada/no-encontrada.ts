import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
@Component({
  standalone: true, imports: [RouterLink], changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<section class="panel"><span class="etiqueta">Error 404</span><h1>No encontramos ese camino</h1><p>La dirección <code>{{ url }}</code> no corresponde a una página de Senderos.</p><a routerLink="/guia">Consulta la guía de seguridad</a><p><a routerLink="/">Volver al inicio</a></p></section>`
})
export class NoEncontrada { protected readonly url = inject(Router).url; }
