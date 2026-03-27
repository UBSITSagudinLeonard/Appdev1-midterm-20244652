import { Routes } from '@angular/router';
import { TasklistComponent } from './Structure/tasklist-component/tasklist-component';
import { TaskFormComponent } from './Structure/task-form-component/task-form-component';
import { TaskViewComponent } from './Structure/task-view-component/task-view-component';

export const routes: Routes = [
  { path: '', component: TasklistComponent },
  { path: 'add', component: TaskFormComponent },
  { path: 'edit/:id', component: TaskFormComponent },
  { path: 'view/:id', component: TaskViewComponent },
  { path: '**', redirectTo: '' }
];