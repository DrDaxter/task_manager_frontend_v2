import { Component, inject, signal } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import {
  MAT_DIALOG_DATA,
  MatDialogModule,
  MatDialogRef,
} from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ProjectsService } from '../../services/projects.service';
import { Project } from '../../../../core/models/project.model';

export interface CreateProjectDialogData {
  userId: string;
}

@Component({
  selector: 'app-create-project-dialog',
  imports: [
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatProgressSpinnerModule,
  ],
  templateUrl: './create-project-dialog.component.html',
  styleUrl: './create-project-dialog.component.scss',
})
export class CreateProjectDialogComponent {
  private readonly dialogRef =
    inject<MatDialogRef<CreateProjectDialogComponent, Project>>(MatDialogRef);
  private readonly data = inject<CreateProjectDialogData>(MAT_DIALOG_DATA);
  private readonly projectsService = inject(ProjectsService);

  readonly saving = signal(false);
  readonly errorMessage = signal<string | null>(null);

  readonly form = new FormGroup({
    projectName: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(100)],
    }),
    // required because the backend's CreateProjectDto marks Description as [Required]
    description: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
  });

  submit(): void {
    if (this.saving()) {
      return;
    }

    const projectName = this.form.controls.projectName.value.trim();
    const description = this.form.controls.description.value.trim();
    if (!projectName) {
      this.form.controls.projectName.setErrors({ required: true });
    }
    if (!description) {
      this.form.controls.description.setErrors({ required: true });
    }
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.saving.set(true);
    this.errorMessage.set(null);

    this.projectsService
      .createProject({ projectName, description, userId: this.data.userId })
      .subscribe({
        next: (project) => this.dialogRef.close(project),
        error: () => {
          this.saving.set(false);
          this.errorMessage.set(
            'No se pudo crear el proyecto. Inténtalo de nuevo.',
          );
        },
      });
  }
}
