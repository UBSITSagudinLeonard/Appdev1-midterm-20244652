import { Component, OnInit } from '@angular/core';
import { TaskService } from '../../task.service';
import { Task } from '../../task.model';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tasklist-component',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './tasklist-component.html'
})
export class TasklistComponent implements OnInit {
  tasks: Task[] = [];

  constructor(private taskService: TaskService, private router: Router) {}

  ngOnInit(): void {
    this.tasks = this.taskService.getTasks();
  }

  deleteTask(id: number) {
    this.taskService.deleteTask(id);
    this.tasks = this.taskService.getTasks();
  }

  viewTask(id: number) {
    this.router.navigate(['/view', id]);
  }

  editTask(id: number) {
    this.router.navigate(['/edit', id]);
  }
}