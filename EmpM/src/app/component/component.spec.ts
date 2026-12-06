import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Component12 } from './component';

describe('Component', () => {
  let component: Component12;
  let fixture: ComponentFixture<Component12>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Component12],
    }).compileComponents();

    fixture = TestBed.createComponent(Component12);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
