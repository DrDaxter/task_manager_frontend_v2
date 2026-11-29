import { Component, inject, OnInit, signal } from '@angular/core';
import { ProjectsCardComponent } from '../../components/projects-card/projects-card.component';
import { KeycloakService } from '../../../../core/services/keycloak.service';
import { switchMap, tap } from 'rxjs';
import { ProjectsService } from '../../services/projects.service';
import { Project } from '../../../../core/models/project.model';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { ProjectBoardState } from '../project-board/project-board.component';
import {
  CreateProjectDialogComponent,
  CreateProjectDialogData,
} from '../../components/create-project-dialog/create-project-dialog.component';

@Component({
  selector: 'app-tasks-page',
  imports: [
    ProjectsCardComponent,
    MatCardModule,
    MatIconModule,
    MatProgressSpinnerModule,
  ],
  templateUrl: './tasks-page.component.html',
  styleUrl: './tasks-page.component.scss',
})
export class TasksPageComponent implements OnInit {
  private readonly keycloakService = inject(KeycloakService);
  private readonly projectService = inject(ProjectsService);
  private readonly dialog = inject(MatDialog);
  private readonly router = inject(Router);

  // Trello-like background colors (defined in styles/_colors.scss), assigned by position
  readonly backgrounds = [
    'var(--tm-board-blue)',
    'var(--tm-board-green)',
    'var(--tm-board-red)',
    'var(--tm-board-purple)',
    'var(--tm-board-orange)',
    'var(--tm-board-dark)',
  ];

  readonly projects = signal<Project[]>([]);
  readonly loading = signal(true);
  readonly userId = signal<string | null>(null);

  ngOnInit(): void {
    this.getProjects();
  }

  getProjects() {
    this.keycloakService
      .getUserId()
      .pipe(
        tap((profile) => this.userId.set(profile.id)),
        switchMap((profile) =>
          this.projectService.getProjectsByUserId(profile.id),
        ),
      )
      .subscribe({
        next: (projects) => {
          this.projects.set(projects ?? []);
          this.loading.set(false);
        },
        error: (error) => {
          console.log(error);
          this.loading.set(false);
        },
      });
  }

  openCreateProject(): void {
    const userId = this.userId();
    if (!userId) {
      return;
    }

    this.dialog
      .open<CreateProjectDialogComponent, CreateProjectDialogData, Project>(
        CreateProjectDialogComponent,
        { data: { userId }, width: '440px', autoFocus: 'first-tabbable' },
      )
      .afterClosed()
      .subscribe((project) => {
        if (project) {
          this.projects.update((projects) => [...projects, project]);
        }
      });
  }

  openProject(project: Project, index: number): void {
    const state: ProjectBoardState = {
      project,
      background: this.getBackground(index),
    };
    this.router.navigate(['/tasksPage/project', project.id], { state });
  }

  getBackground(index: number): string {
    return this.backgrounds[index % this.backgrounds.length];
  }
}
