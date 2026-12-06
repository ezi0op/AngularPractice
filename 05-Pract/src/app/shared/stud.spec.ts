import { TestBed } from '@angular/core/testing';
import { Stud } from './stud';

describe('Stud', () => {
  let service: Stud;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Stud);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
