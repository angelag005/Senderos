import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormField, form, required, email, minLength } from '@angular/forms/signals';
import { MensajeContacto } from '../../modelos/contacto';

const VACIO: MensajeContacto = { nombre: '', correo: '', mensaje: '' };

@Component({
  standalone: true, imports: [FormField], changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<section class="panel"><h1>Contacto</h1><p>Escríbenos para consultar una ruta o compartir una observación.</p>
    <form (submit)="enviar($event)">
      <label>Nombre<input [formField]="campos.nombre" /></label>
      @if (!modelo().nombre.trim()) { <small class="error">El nombre es obligatorio.</small> }
      <label>Correo electrónico<input type="email" [formField]="campos.correo" /></label>
      <label>Mensaje<textarea [formField]="campos.mensaje"></textarea></label>
      @if (modelo().mensaje.length > 0 && modelo().mensaje.trim().length < 10) { <small class="error">Escribe al menos 10 caracteres.</small> }
      <button type="submit" [disabled]="!valido()">Enviar mensaje</button>
    </form>
    @if (enviado()) { <p role="status" class="etiqueta">Mensaje recibido. Gracias por contactar al club.</p> }
  </section>`
})
export class Contacto {
  protected readonly modelo = signal<MensajeContacto>({ ...VACIO });
  protected readonly campos = form(this.modelo, path => {
    required(path.nombre);
    required(path.correo);
    email(path.correo);
    required(path.mensaje);
    minLength(path.mensaje, 10);
  });
  protected readonly enviado = signal(false);
  valido(): boolean {
    const m = this.modelo();
    return !!m.nombre.trim() && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m.correo) && m.mensaje.trim().length >= 10;
  }
  actualizar(campo: keyof MensajeContacto, event: Event): void {
    const valor = (event.target as HTMLInputElement).value;
    this.modelo.update(m => ({ ...m, [campo]: valor }));
    this.enviado.set(false);
  }
  enviar(event: Event): void { event.preventDefault(); if (this.valido()) this.enviado.set(true); }
}
