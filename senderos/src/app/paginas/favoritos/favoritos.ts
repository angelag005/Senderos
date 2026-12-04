import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { TarjetaSendero } from '../../componentes/tarjeta-sendero/tarjeta-sendero';
import { Catalogo } from '../../servicios/catalogo';
import { Favoritos as FavoritosService } from '../../servicios/favoritos';

@Component({
  standalone: true, imports: [TarjetaSendero], changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<h1>Mis senderos favoritos</h1><p class="muted">Tus rutas guardadas para consultar después.</p>
    <div class="grid">@for (s of guardados(); track s.id) { <app-tarjeta-sendero [sendero]="s" [esFavorito]="true" (favorito)="favoritos.alternar($event)" /> }
    @empty { <p class="panel">Todavía no guardas senderos. Explora el catálogo para agregar uno.</p> }</div>`
})
export class MisFavoritos {
  protected readonly favoritos = inject(FavoritosService);
  private readonly catalogo = inject(Catalogo);
  protected readonly guardados = computed(() => this.catalogo.senderos().filter(s => this.favoritos.lista().includes(s.id)));
}
