import { TestBed } from '@angular/core/testing';
import { PieClub } from './pie-club';
describe('PieClub', () => {
  it('presenta el nombre del club y el año', async () => {
    await TestBed.configureTestingModule({ imports: [PieClub] }).compileComponents();
    const fixture = TestBed.createComponent(PieClub);
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Club de Montaña Cumbre');
    expect(fixture.nativeElement.textContent).toContain('2026');
  });
});
