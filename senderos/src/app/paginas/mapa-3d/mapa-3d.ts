import { ChangeDetectionStrategy, Component } from '@angular/core';
@Component({ standalone: true, changeDetection: ChangeDetectionStrategy.OnPush, template: `<section class="panel"><h1>Mapa 3D · función beta</h1><p>Esta demostración experimental estará disponible para el grupo de pruebas del club.</p><div class="paisaje">🏔️ 🧭 🌲</div></section>`, styles: [`.paisaje{font-size:4rem;padding:2rem;background:#e5efe7;border-radius:12px;text-align:center}`] })
export class Mapa3d {}
