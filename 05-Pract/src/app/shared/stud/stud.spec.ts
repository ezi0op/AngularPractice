import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Stud } from './stud';

describe('Stud', () => {
  let component: Stud;
  let fixture: ComponentFixture<Stud>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Stud],
    }).compileComponents();

    fixture = TestBed.createComponent(Stud);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
