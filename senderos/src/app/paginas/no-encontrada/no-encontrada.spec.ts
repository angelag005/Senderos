import { TestBed } from '@angular/core/testing';
import { NoEncontrada } from './no-encontrada';
import { provideRouter } from '@angular/router';
describe('NoEncontrada', () => {
  it('muestra el mensaje 404', async () => {
    await TestBed.configureTestingModule({ imports: [NoEncontrada], providers: [provideRouter([])] }).compileComponents();
    const fixture = TestBed.createComponent(NoEncontrada);
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('No encontramos ese camino');
  });
});
