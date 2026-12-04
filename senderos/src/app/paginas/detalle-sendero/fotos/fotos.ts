import { ChangeDetectionStrategy, Component, input } from '@angular/core';
@Component({
  standalone: true, changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<section class="panel"><h2>Galería de {{ id() }}</h2><div class="galeria">
    @for (foto of fotos; track foto.id) { <figure><div class="paisaje" role="img" [attr.aria-label]="foto.alt">{{ foto.icono }}</div><figcaption>{{ foto.alt }}</figcaption></figure> }
  </div></section>`,
  styles: [`.galeria{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:1rem}.paisaje{background:#dcebdd;border-radius:12px;min-height:130px;display:grid;place-items:center;font-size:4rem}`]
})
export default class Fotos {
  readonly id = input.required<string>();
  protected readonly fotos = [
    { id: 1, icono: '🌲', alt: 'Bosque de montaña junto al sendero' },
    { id: 2, icono: '🏞️', alt: 'Vista panorámica del valle' },
    { id: 3, icono: '⛰️', alt: 'Cumbre rocosa entre nubes' }
  ];
}
