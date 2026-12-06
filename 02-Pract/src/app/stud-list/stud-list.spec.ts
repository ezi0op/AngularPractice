import { ComponentFixture, TestBed } from '@angular/core/testing';
import { StudList } from './stud-list';

describe('StudList', () => {
  let component: StudList;
  let fixture: ComponentFixture<StudList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StudList],
    }).compileComponents();

    fixture = TestBed.createComponent(StudList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
