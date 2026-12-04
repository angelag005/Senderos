import { TestBed } from '@angular/core/testing';
import { Opiniones } from './opiniones';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
describe('Opiniones', () => {
  it('crea la vista de opiniones con un id requerido', async () => {
    await TestBed.configureTestingModule({ imports: [Opiniones], providers: [provideHttpClient(), provideHttpClientTesting()] }).compileComponents();
    const fixture = TestBed.createComponent(Opiniones);
    fixture.componentRef.setInput('id', 'laguna-condor');
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Opiniones de caminantes');
  });
});
