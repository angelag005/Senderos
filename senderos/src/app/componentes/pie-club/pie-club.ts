import { ChangeDetectionStrategy, Component, input } from '@angular/core';
@Component({
  selector: 'app-pie-club', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<footer class="pie"><strong>{{ club() }}</strong><span> · {{ anio() }} · Caminamos con responsabilidad</span></footer>`,
  styles: [`.pie{padding:1.3rem;text-align:center;background:#e5eee7;color:#31584b;margin-top:3rem}`]
})
export class PieClub {
  readonly club = input('Club de Montaña Cumbre');
  readonly anio = input(2026);
}
