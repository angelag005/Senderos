import { TestBed } from '@angular/core/testing';
import { Favoritos } from './favoritos';
describe('Favoritos', () => {
  it('alterna un sendero y actualiza el total', () => {
    TestBed.configureTestingModule({});
    const service = TestBed.inject(Favoritos);
    service.alternar('laguna-condor');
    expect(service.total()).toBe(1);
    service.alternar('laguna-condor');
    expect(service.total()).toBe(0);
  });
});
