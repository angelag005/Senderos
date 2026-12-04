import { TestBed } from '@angular/core/testing';
import { GuiaSeguridad } from './guia-seguridad';
describe('GuiaSeguridad', () => {
  it('muestra los tres consejos básicos', async () => {
    await TestBed.configureTestingModule({ imports: [GuiaSeguridad] }).compileComponents();
    const fixture = TestBed.createComponent(GuiaSeguridad);
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Lleva agua');
    expect(fixture.nativeElement.textContent).toContain('Revisa el clima');
    expect(fixture.nativeElement.textContent).toContain('Avisa tu ruta');
  });
});
