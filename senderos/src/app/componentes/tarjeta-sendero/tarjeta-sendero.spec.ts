import { TestBed } from '@angular/core/testing';
import { TarjetaSendero } from './tarjeta-sendero';
import { SENDEROS } from '../../datos/senderos';
describe('TarjetaSendero', () => {
  it('muestra el nombre y la distancia', async () => {
    await TestBed.configureTestingModule({ imports: [TarjetaSendero] }).compileComponents();
    const fixture = TestBed.createComponent(TarjetaSendero);
    fixture.componentRef.setInput('sendero', SENDEROS[0]);
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Laguna del Cóndor');
    expect(fixture.nativeElement.textContent).toContain('8.4 km');
  });
});
