import { TestBed } from '@angular/core/testing';
import { Inicio } from './inicio';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
describe('Inicio', () => {
  it('muestra senderos y refugios destacados', async () => {
    await TestBed.configureTestingModule({ imports: [Inicio], providers: [provideRouter([]), provideHttpClient()] }).compileComponents();
    const fixture = TestBed.createComponent(Inicio);
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Senderos destacados');
    expect(fixture.nativeElement.textContent).toContain('Refugio Alto del Cóndor');
  });
});
