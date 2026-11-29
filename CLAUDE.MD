# Project instruction for CLaude

## Project overview

This is a task manager project that helps users to organize theirs to do lists. It is non commercial project
inspired by Trello App (https://trello.com).

## Tech Stack

- Frontend: Angular 19.0.0 (Stand Alone componentes).
- Frontend testing: Karma, Jasmine (posible refactor to vitest)
- Security and authoritation: angular-keycloak 19.0.0, keycloak-js 26.0.0.
- Backend: .NET CORE 8 (entity framework).
- Database: Mysql.

## Project Structure

El proyecto usa **standalone components** (sin NgModules). Toda la organización de carpetas debe respetar esta estructura:

```
src/
├── app/
│   ├── core/                      # Singleton de la aplicación (se carga una sola vez)
│   │   ├── guards/
│   │   ├── interceptors/
│   │   ├── services/
│   │   └── models/
│   │
│   ├── shared/                    # Elementos reutilizables entre features
│   │   ├── components/
│   │   ├── directives/
│   │   └── pipes/
│   │
│   ├── features/                  # Funcionalidades de negocio (carga lazy)
│   │   ├── auth/
│   │   │   ├── pages/
│   │   │   ├── components/
│   │   │   ├── services/
│   │   │   └── auth.routes.ts
│   │   └── dashboard/
│   │       ├── pages/
│   │       ├── components/
│   │       ├── services/
│   │       └── dashboard.routes.ts
│   │
│   ├── app.component.ts           # Componente raíz standalone
│   ├── app.config.ts              # Configuración global (providers, interceptors, router)
│   └── app.routes.ts              # Rutas raíz con lazy loading hacia features
│
├── assets/                        # Imágenes, fuentes, íconos y archivos estáticos
└── environments/                  # Configuración por ambiente
```

## Current focus

Clicking the project card I need to see a redirect to a new page which will contain all the task, at first the canva shoul be empty, there shoul be a buttom to add a new task list, when clicking the buttom it should display a input to insert the name of the list (like trello canva).
Do not implemennt service yet only desing.

<!-- inside the create project modal I want to add a new fields which will be: description, limit date, project (project name will be a select with the projects list, use this endpoint: http://localhost:5227/api/Project) and priority (priority should have two options: prioridad alta y prioridad media).
To shave the date you have to use `http://localhost:5227/api/Task` the request is

```
{
  "taskName": "string",
  "description": "string",
  "priorityType": "string",
  "limitDate": "2026-11-29T22:40:08.178Z",
  "userId": 0,
  "projectId": 0
}
``` -->
