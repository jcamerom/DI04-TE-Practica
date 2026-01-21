import { TestBed } from '@angular/core/testing';

import { Gestionapi } from './gestionapi';

describe('Gestionapi', () => {
  let service: Gestionapi;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Gestionapi);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
