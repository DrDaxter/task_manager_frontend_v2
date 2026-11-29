import { Component, input } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { Project } from '../../../../core/models/project.model';

@Component({
  selector: 'app-projects-card',
  imports: [MatCardModule, MatIconModule],
  templateUrl: './projects-card.component.html',
  styleUrl: './projects-card.component.scss',
})
export class ProjectsCardComponent {
  readonly project = input.required<Project>();
  readonly background = input<string>('var(--tm-board-default)');
}
