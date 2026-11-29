import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import {
  CreateProjectRequest,
  Project,
} from '../../../core/models/project.model';

@Injectable({
  providedIn: 'root',
})
export class ProjectsService {
  // temporary backend url, will be replaced with env variable in the future
  private readonly baseUrl = 'http://localhost:5227/api';

  private readonly httpClient = inject(HttpClient);

  getProjectsByUserId(userId: string): Observable<Project[]> {
    return this.httpClient.get<Project[]>(
      this.baseUrl + '/Project/GetProjectsByUserId/' + userId,
    );
  }

  createProject(project: CreateProjectRequest): Observable<Project> {
    return this.httpClient.post<Project>(this.baseUrl + '/Project', project);
  }
}
