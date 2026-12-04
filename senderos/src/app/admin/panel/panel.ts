import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Sesion } from '../../servicios/sesion';
@Component({
  standalone: true, imports: [RouterLink], changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<section class="panel"><span class="etiqueta">Zona privada</span><h1>Panel de guías</h1><p>Bienvenido/a, {{ sesion.nombre() }}.</p><p>Desde aquí el equipo puede organizar información del club.</p><a routerLink="/">Volver a Senderos</a><p><button type="button" (click)="sesion.cerrar()">Cerrar sesión</button></p></section>`
})
export class Panel { protected readonly sesion = inject(Sesion); }
