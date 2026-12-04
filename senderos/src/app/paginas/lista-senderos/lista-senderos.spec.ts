import { TestBed } from '@angular/core/testing';
import { ListaSenderos } from './lista-senderos';
import { provideRouter } from '@angular/router';
describe('ListaSenderos', () => {
  it('renderiza la lista de senderos', async () => {
    await TestBed.configureTestingModule({ imports: [ListaSenderos], providers: [provideRouter([])] }).compileComponents();
    const fixture = TestBed.createComponent(ListaSenderos);
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Todos los senderos');
  });
});
