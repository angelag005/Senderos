import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Favoritos } from '../../servicios/favoritos';
import { Recientes } from '../../servicios/recientes';
import { Sendero } from '../../modelos/sendero';

@Component({
  standalone: true, imports: [RouterLink, RouterLinkActive, RouterOutlet], changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (sendero; as s) {
      <a routerLink="/senderos">← Todos los senderos</a>
      <header class="detalle panel"><span class="etiqueta">{{ s.region }}</span><h1>{{ s.nombre }}</h1><p>{{ s.descripcion }}</p>
        <div class="datos"><span>{{ s.distanciaKm }} km</span><span>{{ s.duracionHoras }} horas</span><span>{{ s.altitudMsnm }} m s. n. m.</span><span>{{ s.dificultad }}</span></div>
        <button type="button" (click)="favoritos.alternar(s.id)">{{ favoritos.contiene(s.id) ? 'Quitar de favoritos' : 'Guardar en favoritos' }}</button>
        <button type="button" (click)="volverOrdenado()">Volver a la lista ordenada</button>
      </header>
      <nav class="pestanas" aria-label="Secciones del sendero">
        <a routerLink="resumen" routerLinkActive="activa">Resumen</a>
        <a routerLink="opiniones" routerLinkActive="activa">Opiniones</a>
        <a routerLink="fotos" routerLinkActive="activa">Fotos</a>
        <a routerLink="planear" routerLinkActive="activa">Planear</a>
      </nav>
      <router-outlet />
    } @else { <p class="panel">No encontramos este sendero.</p> }
  `,
  styles: [`.detalle{margin:1rem 0}.datos,.pestanas{display:flex;gap:1rem;flex-wrap:wrap;margin:1rem 0}.datos span{background:#edf4ee;padding:.5rem;border-radius:8px}.pestanas{border-bottom:1px solid #ccd9cf}.pestanas a{padding:.7rem;text-decoration:none}.pestanas a.activa{border-bottom:3px solid #176b55;font-weight:700}`]
})
export class DetalleSendero {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  protected readonly favoritos = inject(Favoritos);
  private readonly recientes = inject(Recientes);
  protected readonly sendero = this.route.snapshot.data['sendero'] as Sendero | undefined;
  constructor() { if (this.sendero) this.recientes.registrar(this.sendero.id); }
  volverOrdenado(): void { void this.router.navigate(['/senderos'], { queryParams: { orden: 'distancia' } }); }
}
