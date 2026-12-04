import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormField, form, required, min, max, email } from '@angular/forms/signals';
import { FormularioConCambios } from '../../../guards/puede-salir';

interface PlanSalida { nombre: string; correo: string; personas: number; fecha: string; notas: string; }
const PLAN_VACIO: PlanSalida = { nombre: '', correo: '', personas: 1, fecha: '', notas: '' };

@Component({
  standalone: true, imports: [FormField], changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="panel"><h2>Planear una salida</h2><p>Completa los datos para organizar tu caminata.</p>
      <form (submit)="guardar($event)">
        <label>Nombre<input [formField]="campos.nombre" /></label>
        @if (modelo().nombre.length === 0) { <small class="error">El nombre es obligatorio.</small> }
        <label>Correo<input type="email" [formField]="campos.correo" /></label>
        <label>Personas<input type="number" [formField]="campos.personas" /></label>
        <label>Fecha<input type="date" [formField]="campos.fecha" /></label>
        <label>Notas<textarea [formField]="campos.notas"></textarea></label>
        <button type="submit" [disabled]="!valido()">Guardar plan</button>
      </form>
      @if (guardado()) { <p role="status" class="etiqueta">Plan guardado localmente.</p> }
    </section>
  `
})
export class Planear implements FormularioConCambios {
  protected readonly modelo = signal<PlanSalida>({ ...PLAN_VACIO });
  protected readonly campos = form(this.modelo, path => {
    required(path.nombre, { message: 'Escribe tu nombre.' });
    required(path.correo, { message: 'Escribe tu correo.' });
    email(path.correo, { message: 'Escribe un correo válido.' });
    min(path.personas, 1, { message: 'Debe asistir al menos una persona.' });
    max(path.personas, 12, { message: 'Máximo 12 personas.' });
    required(path.fecha, { message: 'Selecciona una fecha.' });
  });
  protected readonly guardado = signal(false);
  private readonly inicial = JSON.stringify(PLAN_VACIO);
  valido(): boolean {
    const m = this.modelo();
    return !!m.nombre.trim() && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m.correo) && m.personas >= 1 && m.personas <= 12 && !!m.fecha;
  }
  actualizar(campo: 'nombre'|'correo'|'fecha'|'notas', event: Event): void {
    const valor = (event.target as HTMLInputElement).value;
    this.modelo.update(m => ({ ...m, [campo]: valor }));
    this.guardado.set(false);
  }
  actualizarNumero(event: Event): void {
    const valor = Number((event.target as HTMLInputElement).value);
    this.modelo.update(m => ({ ...m, personas: valor }));
    this.guardado.set(false);
  }
  guardar(event: Event): void { event.preventDefault(); if (this.valido()) this.guardado.set(true); }
  hayCambiosSinGuardar(): boolean { return JSON.stringify(this.modelo()) !== this.inicial && !this.guardado(); }
}
