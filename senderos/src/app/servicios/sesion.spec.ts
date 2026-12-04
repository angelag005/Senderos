import { TestBed } from '@angular/core/testing';
import { Sesion } from './sesion';
describe('Sesion', () => {
  it('inicia y cierra la sesión', () => {
    TestBed.configureTestingModule({});
    const service = TestBed.inject(Sesion);
    service.iniciar('Guía');
    expect(service.activa()).toBe(true);
    service.cerrar();
    expect(service.activa()).toBe(false);
  });
});
