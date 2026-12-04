import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Favoritos } from './servicios/favoritos';
import { PieClub } from './componentes/pie-club/pie-club';

@Component({
  selector: 'app-root', standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, PieClub],
  templateUrl: './app.html', styleUrl: './app.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class App {
  protected readonly titulo = signal('Senderos');
  protected readonly club = signal('Club de Montaña Cumbre');
  protected readonly anio = signal(2026);
  protected readonly favoritos = inject(Favoritos);
}
