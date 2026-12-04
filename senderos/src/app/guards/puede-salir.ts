import { CanDeactivateFn } from '@angular/router';

export interface FormularioConCambios { hayCambiosSinGuardar(): boolean; }

export const puedeSalirGuard: CanDeactivateFn<FormularioConCambios> = component =>
  !component.hayCambiosSinGuardar() || globalThis.confirm('Tienes cambios sin guardar. ¿Deseas salir?');
