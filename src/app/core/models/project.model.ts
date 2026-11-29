export interface Project {
  id: number;
  projectName: string;
  description: string;
  userId: string;
}

export interface CreateProjectRequest {
  projectName: string;
  description: string;
  userId: string;
}
