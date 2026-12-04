import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { TarjetaSendero } from '../../componentes/tarjeta-sendero/tarjeta-sendero';
import { TarjetaRefugio } from '../../componentes/tarjeta-refugio/tarjeta-refugio';
import { Catalogo } from '../../servicios/catalogo';
import { Favoritos } from '../../servicios/favoritos';
import { REFUGIOS } from '../../datos/refugios';
import { Mochila } from '../../servicios/mochila';
import { RouterLink } from '@angular/router';

@Component({
  standalone: true, imports: [TarjetaSendero, TarjetaRefugio, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="hero">
      <div><span class="etiqueta">Explora el Quindío</span><h1>La montaña te está llamando.</h1>
      <p>Encuentra caminos, prepara tu mochila y comparte rutas seguras con la comunidad.</p>
      <a class="boton" routerLink="/senderos">Explorar senderos</a></div>
      <div class="montana" aria-hidden="true">🏔️</div>
    </section>
    <section class="seccion">
      <div class="encabezado"><div><h2>Senderos destacados</h2><p class="muted">{{ catalogo.senderos().length }} rutas para descubrir</p></div><a routerLink="/senderos">Ver todos →</a></div>
      <div class="grid">
        @for (s of destacados; track s.id) {
          <app-tarjeta-sendero [sendero]="s" [esFavorito]="favoritos.contiene(s.id)" (favorito)="favoritos.alternar($event)" />
        }
      </div>
    </section>
    <section class="seccion">
      <h2>Refugios de montaña</h2><p class="muted">Lugares para descansar durante las rutas largas.</p>
      <div class="grid">
        @for (r of refugios; track r.id) { <app-tarjeta-refugio [refugio]="r" (reservar)="reservas.update(n => n + 1)" /> }
      </div>
      <p class="etiqueta">Solicitudes de reserva: {{ reservas() }}</p>
    </section>
    <section class="panel mochila">
      <div><h2>Revisa tu mochila</h2><p>Te faltan {{ mochila.faltan() }} objetos.</p></div>
      <div class="acciones">
        <button type="button" (click)="mochila.agregar('Agua')">Agregar Agua</button>
        <button type="button" (click)="mochila.agregar('Linterna')">Agregar Linterna</button>
      </div>
      <ul>@for (o of mochila.lista(); track o.nombre) { <li>{{ o.nombre }} — {{ o.listo ? 'Listo' : 'Pendiente' }} @if (!o.listo) { <button type="button" (click)="mochila.marcar(o.nombre)">Marcar listo</button> }</li> }</ul>
    </section>
  `,
  styles: [`.hero{background:linear-gradient(120deg,#dcebdd,#f7f4e8);border-radius:22px;padding:clamp(1.5rem,5vw,4rem);display:flex;align-items:center;justify-content:space-between;gap:2rem}.hero h1{font-size:clamp(2rem,5vw,3.8rem);max-width:650px;margin:.8rem 0}.hero p{max-width:580px;font-size:1.1rem}.montana{font-size:clamp(5rem,15vw,10rem)}.seccion{margin-top:2.5rem}.encabezado,.acciones{display:flex;align-items:center;justify-content:space-between;gap:1rem;flex-wrap:wrap}.mochila{margin-top:2rem}`]
})
export class Inicio {
  protected readonly catalogo = inject(Catalogo);
  protected readonly favoritos = inject(Favoritos);
  protected readonly mochila = inject(Mochila);
  protected readonly refugios = REFUGIOS;
  protected readonly destacados = this.catalogo.senderos().filter(s => s.destacado);
  protected readonly reservas = signal(0);
}
