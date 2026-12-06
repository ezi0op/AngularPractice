import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CondRendering } from './cond-rendering';

describe('CondRendering', () => {
  let component: CondRendering;
  let fixture: ComponentFixture<CondRendering>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CondRendering],
    }).compileComponents();

    fixture = TestBed.createComponent(CondRendering);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
