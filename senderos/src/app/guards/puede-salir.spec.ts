import { describe, expect, it, vi } from 'vitest';
import { puedeSalirGuard, FormularioConCambios } from './puede-salir';
describe('puedeSalirGuard', () => {
  it('permite salir si no hay cambios pendientes', () => {
    const component: FormularioConCambios = { hayCambiosSinGuardar: () => false };
    expect(puedeSalirGuard(component, {} as never, {} as never, {} as never)).toBe(true);
  });
});
