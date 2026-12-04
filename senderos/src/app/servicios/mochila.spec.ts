import { TestBed } from '@angular/core/testing';
import { Mochila } from './mochila';
describe('Mochila', () => {
  let mochila: Mochila;
  beforeEach(() => { TestBed.configureTestingModule({}); mochila = TestBed.inject(Mochila); });
  it('agregar incorpora un objeto a la lista', () => {
    const antes = mochila.lista().length;
    mochila.agregar('Silbato');
    expect(mochila.lista()).toHaveLength(antes + 1);
  });
  it('marcar reduce la cantidad pendiente', () => {
    const antes = mochila.faltan();
    mochila.marcar('Agua');
    expect(mochila.faltan()).toBe(antes - 1);
  });
});
