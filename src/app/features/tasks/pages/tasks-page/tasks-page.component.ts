import { Component, inject, OnInit, signal } from '@angular/core';
import { ProjectsCardComponent } from '../../components/projects-card/projects-card.component';
import { KeycloakService } from '../../../../core/services/keycloak.service';
import { map, switchMap } from 'rxjs';
import { ProjectsService } from '../../services/projects.service';
import { Project } from '../../../../core/models/project.model';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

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

  ngOnInit(): void {
    this.getProjects();
  }

  getProjects() {
    this.keycloakService
      .getUserId()
      .pipe(
        map((item) => item.id),
        switchMap((userId) => this.projectService.getProjectsByUserId(userId)),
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

  getBackground(index: number): string {
    console.log(index % this.backgrounds.length);
    return this.backgrounds[index % this.backgrounds.length];
  }
}
