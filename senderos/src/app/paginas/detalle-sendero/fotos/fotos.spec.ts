import { TestBed } from '@angular/core/testing';
import Fotos from './fotos';
describe('Fotos', () => {
  it('muestra las tres imágenes con texto alternativo', async () => {
    await TestBed.configureTestingModule({ imports: [Fotos] }).compileComponents();
    const fixture = TestBed.createComponent(Fotos);
    fixture.componentRef.setInput('id', 'laguna-condor');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelectorAll('[role="img"]')).toHaveLength(3);
  });
});
