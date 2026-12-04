import { TestBed } from '@angular/core/testing';
import { Contacto } from './contacto';
describe('Contacto', () => {
  it('muestra el formulario y mantiene deshabilitado el envío sin datos', async () => {
    await TestBed.configureTestingModule({ imports: [Contacto] }).compileComponents();
    const fixture = TestBed.createComponent(Contacto);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('button').disabled).toBe(true);
  });
});
