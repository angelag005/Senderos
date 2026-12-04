import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { TarjetaSendero } from '../../componentes/tarjeta-sendero/tarjeta-sendero';
import { Catalogo } from '../../servicios/catalogo';
import { Favoritos } from '../../servicios/favoritos';
import { Dificultad } from '../../modelos/sendero';

@Component({
  standalone: true, imports: [TarjetaSendero, RouterLink], changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="pagina"><span class="etiqueta">Explora</span><h1>Todos los senderos</h1><p class="muted">Filtra y ordena tu próxima aventura.</p></header>
    <div class="filtros panel">
      <label>Dificultad
        <select [value]="dificultadActual" (change)="cambiarDificultad($event)">
          <option value="">Todas</option><option value="baja">Baja</option><option value="media">Media</option><option value="alta">Alta</option>
        </select>
      </label>
      <span>Ordenar:</span>
      <a [routerLink]="[]" [queryParams]="{orden:'nombre'}" queryParamsHandling="merge">A–Z</a>
      <a [routerLink]="[]" [queryParams]="{orden:'distancia'}" queryParamsHandling="merge">Más cortos primero</a>
    </div>
    <p>{{ visibles().length }} senderos encontrados</p>
    <div class="grid">
      @for (s of visibles(); track s.id) {
        <app-tarjeta-sendero [sendero]="s" [esFavorito]="favoritos.contiene(s.id)" (favorito)="favoritos.alternar($event)" />
      } @empty { <p class="panel">No hay senderos con esos filtros.</p> }
    </div>
  `,
  styles: [`.pagina{margin-bottom:1.5rem}.filtros{display:flex;align-items:center;gap:1rem;flex-wrap:wrap;margin-bottom:1rem}.filtros label{max-width:220px;margin:0}`]
})
export class ListaSenderos {
  private readonly catalogo = inject(Catalogo);
  protected readonly favoritos = inject(Favoritos);
  readonly dificultad = input<Dificultad | undefined>();
  readonly orden = input<'nombre' | 'distancia'>();
  protected readonly dificultadActual = this.dificultad() ?? '';
  protected readonly visibles = computed(() => {
    let lista = [...this.catalogo.senderos()];
    if (this.dificultad()) lista = lista.filter(s => s.dificultad === this.dificultad());
    return this.orden() === 'distancia' ? lista.sort((a,b) => a.distanciaKm - b.distanciaKm) : lista.sort((a,b) => a.nombre.localeCompare(b.nombre));
  });
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  cambiarDificultad(event: Event): void {
    const valor = (event.target as HTMLSelectElement).value;
    void this.router.navigate([], { relativeTo: this.route, queryParams: { dificultad: valor || null }, queryParamsHandling: 'merge' });
  }
}
