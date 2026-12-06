import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DbBinding } from './db-binding';

describe('DbBinding', () => {
  let component: DbBinding;
  let fixture: ComponentFixture<DbBinding>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DbBinding],
    }).compileComponents();

    fixture = TestBed.createComponent(DbBinding);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
