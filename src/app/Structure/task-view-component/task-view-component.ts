import { Component, OnInit } from '@angular/core';
import { TaskService } from '../../task.service';
import { Task } from '../../task.model';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-task-view-component',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './task-view-component.html'
})
export class TaskViewComponent implements OnInit {
  task: Task | undefined;

  constructor(private taskService: TaskService, private route: ActivatedRoute, private router: Router) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.task = this.taskService.getTask(id);
  }

  back() {
    this.router.navigate(['/']);
  }
}