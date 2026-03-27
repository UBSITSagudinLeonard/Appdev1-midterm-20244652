import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TaskfromComponent } from './task-form-component';

describe('TaskfromComponent', () => {
  let component: TaskfromComponent;
  let fixture: ComponentFixture<TaskfromComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaskfromComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TaskfromComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
