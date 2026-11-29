import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { Project } from '../../../../core/models/project.model';
import { TaskList } from '../../../../core/models/task-list.model';
import { AddListComponent } from '../../components/add-list/add-list.component';
import { TaskListComponent } from '../../components/task-list/task-list.component';

// data passed by the projects page through router navigation state
export interface ProjectBoardState {
  project?: Project;
  background?: string;
}

@Component({
  selector: 'app-project-board',
  imports: [
    RouterLink,
    MatIconModule,
    MatButtonModule,
    AddListComponent,
    TaskListComponent,
  ],
  templateUrl: './project-board.component.html',
  styleUrl: './project-board.component.scss',
})
export class ProjectBoardComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly state = (history.state ?? {}) as ProjectBoardState;

  readonly projectId = Number(this.route.snapshot.paramMap.get('id'));
  readonly projectName = this.state.project?.projectName ?? 'Proyecto';
  readonly background = this.state.background ?? 'var(--tm-board-default)';

  // design only: lists live in memory until the lists service exists
  readonly lists = signal<TaskList[]>([]);
  private nextListId = 1;

  addList(name: string): void {
    this.lists.update((lists) => [...lists, { id: this.nextListId++, name }]);
  }
}
