import { TestBed } from '@angular/core/testing';
import { TarjetaRefugio } from './tarjeta-refugio';
import { REFUGIOS } from '../../datos/refugios';
describe('TarjetaRefugio', () => {
  it('muestra el nombre del refugio', async () => {
    await TestBed.configureTestingModule({ imports: [TarjetaRefugio] }).compileComponents();
    const fixture = TestBed.createComponent(TarjetaRefugio);
    fixture.componentRef.setInput('refugio', REFUGIOS[0]);
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Refugio Alto del Cóndor');
  });
  it('emite el id al reservar', async () => {
    await TestBed.configureTestingModule({ imports: [TarjetaRefugio] }).compileComponents();
    const fixture = TestBed.createComponent(TarjetaRefugio);
    fixture.componentRef.setInput('refugio', REFUGIOS[0]);
    const emitido = vi.fn();
    fixture.componentInstance.reservar.subscribe(emitido);
    fixture.detectChanges();
    fixture.nativeElement.querySelector('button').click();
    expect(emitido).toHaveBeenCalledWith('refugio-condor');
  });
});
