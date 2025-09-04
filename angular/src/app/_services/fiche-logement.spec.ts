import { TestBed } from '@angular/core/testing';

import { ficheLogement } from './fiche-logement';

describe('Auth', () => {
  let service: ficheLogement;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ficheLogement);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
