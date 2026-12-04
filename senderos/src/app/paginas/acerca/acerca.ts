import { ChangeDetectionStrategy, Component } from '@angular/core';
@Component({ standalone: true, changeDetection: ChangeDetectionStrategy.OnPush, template: `<section class="panel"><h1>Acerca del club</h1><p>Senderos es el espacio del Club de Montaña Cumbre para descubrir rutas, compartir experiencias y caminar de forma responsable.</p></section>` })
export class Acerca {}
