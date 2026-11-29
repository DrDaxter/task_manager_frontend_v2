import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { of, throwError } from 'rxjs';
import { provideNoopAnimations } from '@angular/platform-browser/animations';

import { CreateProjectDialogComponent } from './create-project-dialog.component';
import { ProjectsService } from '../../services/projects.service';
import { Project } from '../../../../core/models/project.model';

describe('CreateProjectDialogComponent', () => {
  let component: CreateProjectDialogComponent;
  let fixture: ComponentFixture<CreateProjectDialogComponent>;
  let dialogRef: jasmine.SpyObj<MatDialogRef<CreateProjectDialogComponent>>;
  let projectsService: jasmine.SpyObj<ProjectsService>;

  const created: Project = {
    id: 1,
    projectName: 'Casa',
    description: 'Tareas de la casa',
    userId: 'user-1',
  };

  beforeEach(async () => {
    dialogRef = jasmine.createSpyObj('MatDialogRef', ['close']);
    projectsService = jasmine.createSpyObj('ProjectsService', ['createProject']);

    await TestBed.configureTestingModule({
      imports: [CreateProjectDialogComponent],
      providers: [
        provideNoopAnimations(),
        { provide: MatDialogRef, useValue: dialogRef },
        { provide: MAT_DIALOG_DATA, useValue: { userId: 'user-1' } },
        { provide: ProjectsService, useValue: projectsService },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(CreateProjectDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should not submit when the description is missing', () => {
    component.form.setValue({ projectName: 'Casa', description: '   ' });
    component.submit();
    expect(projectsService.createProject).not.toHaveBeenCalled();
  });

  it('should create the project with the user id and close with it', () => {
    projectsService.createProject.and.returnValue(of(created));
    component.form.setValue({
      projectName: '  Casa  ',
      description: ' Tareas de la casa ',
    });

    component.submit();

    expect(projectsService.createProject).toHaveBeenCalledWith({
      projectName: 'Casa',
      description: 'Tareas de la casa',
      userId: 'user-1',
    });
    expect(dialogRef.close).toHaveBeenCalledWith(created);
  });

  it('should show an error and stay open when the request fails', () => {
    projectsService.createProject.and.returnValue(throwError(() => new Error('x')));
    component.form.setValue({ projectName: 'Casa', description: 'Algo' });

    component.submit();

    expect(dialogRef.close).not.toHaveBeenCalled();
    expect(component.errorMessage()).toBeTruthy();
    expect(component.saving()).toBeFalse();
  });
});
