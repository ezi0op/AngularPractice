import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AddStud } from './add-stud';

describe('AddStud', () => {
  let component: AddStud;
  let fixture: ComponentFixture<AddStud>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddStud],
    }).compileComponents();

    fixture = TestBed.createComponent(AddStud);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
