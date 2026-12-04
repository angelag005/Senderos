import { TestBed } from '@angular/core/testing';
import { Planear } from './planear';
describe('Planear', () => {
  it('inicia sin cambios y exige datos válidos', async () => {
    await TestBed.configureTestingModule({ imports: [Planear] }).compileComponents();
    const fixture = TestBed.createComponent(Planear);
    fixture.detectChanges();
    expect(fixture.componentInstance.hayCambiosSinGuardar()).toBe(false);
    expect(fixture.componentInstance.valido()).toBe(false);
  });
});
