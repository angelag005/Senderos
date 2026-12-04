import { TestBed } from '@angular/core/testing';
import { Config } from './config';
describe('Config', () => {
  it('mantiene beta desactivada hasta activarla', () => {
    TestBed.configureTestingModule({});
    const config = TestBed.inject(Config);
    expect(config.beta()).toBe(false);
    config.activarBeta();
    expect(config.beta()).toBe(true);
  });
});
