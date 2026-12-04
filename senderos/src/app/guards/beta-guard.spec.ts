import { TestBed } from '@angular/core/testing';
import { Config } from '../servicios/config';
import { betaGuard } from './beta-guard';
describe('betaGuard', () => {
  it('oculta la ruta beta y la permite cuando se activa', () => {
    TestBed.configureTestingModule({});
    expect(TestBed.runInInjectionContext(() => betaGuard({} as never, []))).toBe(false);
    TestBed.inject(Config).activarBeta();
    expect(TestBed.runInInjectionContext(() => betaGuard({} as never, []))).toBe(true);
  });
});
