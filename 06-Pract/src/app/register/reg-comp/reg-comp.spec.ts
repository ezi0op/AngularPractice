import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RegComp } from './reg-comp';

describe('RegComp', () => {
  let component: RegComp;
  let fixture: ComponentFixture<RegComp>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegComp],
    }).compileComponents();

    fixture = TestBed.createComponent(RegComp);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
