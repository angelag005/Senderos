import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { Refugios } from './refugios';
describe('Refugios HTTP', () => {
  let http: HttpTestingController;
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    http = TestBed.inject(HttpTestingController);
  });
  afterEach(() => http.verify());
  it('recibe y filtra los refugios del sendero', async () => {
    const service = TestBed.inject(Refugios);
    const req = http.expectOne('/datos/refugios.json');
    req.flush([{ id:'r1', nombre:'Refugio', capacidad:4, senderoId:'laguna-condor', tieneAgua:true, servicios:['camas'] }]);
    await TestBed.inject(import('@angular/core').then as never);
    expect(service.datos()).toHaveLength(1);
  });
  it('representa un error HTTP 500', () => {
    const service = TestBed.inject(Refugios);
    http.expectOne('/datos/refugios.json').flush('fallo', { status: 500, statusText: 'Server Error' });
    expect(service.error()).toBeTruthy();
  });
});
