import { Component, OnInit } from '@angular/core';
import { TaskService } from '../../task.service';
import { Task } from '../../task.model';
import { Router, ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-task-form-component',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './task-form-component.html'
})
export class TaskFormComponent implements OnInit {
  task: Task = { id: 0, title: '', description: '', dueDate: '', status: 'Pending', priority: 'Low' };
  isEdit = false;

  constructor(private taskService: TaskService, private router: Router, private route: ActivatedRoute) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      const existingTask = this.taskService.getTask(id);
      if (existingTask) {
        this.task = { ...existingTask };
        this.isEdit = true;
      }
    }
  }

  submit() {
    if (this.isEdit) {
      this.taskService.updateTask(this.task);
    } else {
      this.taskService.addTask(this.task);
    }
    this.router.navigate(['/']);
  }

back() {
  this.router.navigate(['/']);
}
}
