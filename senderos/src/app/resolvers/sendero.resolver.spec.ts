import { TestBed } from '@angular/core/testing';
import { senderoResolver } from './sendero.resolver';
import { Catalogo } from '../servicios/catalogo';
describe('senderoResolver', () => {
  it('resuelve un sendero existente', () => {
    TestBed.configureTestingModule({});
    const resultado = TestBed.runInInjectionContext(() => senderoResolver({ paramMap: { get: () => 'laguna-condor' } } as never, {} as never));
    expect((resultado as { nombre: string }).nombre).toBe('Laguna del Cóndor');
    expect(TestBed.inject(Catalogo).senderos().length).toBeGreaterThan(0);
  });
});
