import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { sesionGuard } from './sesion-guard';
import { Sesion } from '../servicios/sesion';
describe('sesionGuard', () => {
  it('redirige al login cuando no hay sesión', () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const tree = TestBed.runInInjectionContext(() => sesionGuard({} as never, { url: '/admin' } as never));
    expect(TestBed.inject(Router).serializeUrl(tree as never)).toContain('/login');
    expect(TestBed.inject(Sesion).activa()).toBe(false);
  });
});
