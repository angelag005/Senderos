import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { Router } from '@angular/router';
import { Sesion } from '../../servicios/sesion';
@Component({
  standalone: true, changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<section class="panel acceso"><h1>Acceso para guías</h1><p>Inicia una sesión de demostración para acceder al panel del club.</p><label>Nombre<input #nombre value="Guía de montaña" /></label><button type="button" (click)="entrar(nombre.value)">Entrar como guía</button></section>`,
  styles: [`.acceso{max-width:520px;margin:2rem auto}`]
})
export class Login {
  readonly volver = input<string>();
  private readonly sesion = inject(Sesion);
  private readonly router = inject(Router);
  protected entrar(nombre: string): void {
    this.sesion.iniciar(nombre.trim() || 'Guía de montaña');
    void this.router.navigateByUrl(this.volver() ?? '/admin');
  }
}
