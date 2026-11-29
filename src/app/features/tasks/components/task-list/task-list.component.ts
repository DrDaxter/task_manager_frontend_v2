import { Component, input } from '@angular/core';
import { TaskList } from '../../../../core/models/task-list.model';

@Component({
  selector: 'app-task-list',
  templateUrl: './task-list.component.html',
  styleUrl: './task-list.component.scss',
})
export class TaskListComponent {
  readonly list = input.required<TaskList>();
}
