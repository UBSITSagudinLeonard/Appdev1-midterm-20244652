import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TaskviewComponent } from './task-view-component';

describe('TaskviewComponent', () => {
  let component: TaskviewComponent;
  let fixture: ComponentFixture<TaskviewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaskviewComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TaskviewComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
