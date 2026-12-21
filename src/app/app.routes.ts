
import { Routes } from '@angular/router';
import { authGuard } from './module/auth/guards/auth.guard';

export const routes: Routes = [

  // Default route
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () => import('./module/home/home').then(m => m.Home)
  },
//Authentication Reoutes
  {
    path : 'auth',
    loadChildren : () => import('./module/auth/auth.routes').then(m => m.AUTH_ROUTES)
  },
  {
    path: 'dashboard',
    canActivate: [authGuard],
    loadComponent: () => import('./module/dashboard/dashboard').then(m => m.Dashboard)
  },

//   // Authentication
//   {
//     path: 'auth',
//     loadChildren: () =>
//       import('./module/auth/auth.routes')
//         .then(m => m.AUTH_ROUTES)
//   },

//   // Dashboard
//   {
//     path: 'dashboard',
//     loadChildren: () =>
//       import('./module/dashboard/dashboard.routes')
//         .then(m => m.DASHBOARD_ROUTES)
//   },

//   // Organization
//   {
//     path: 'organization',
//     loadChildren: () =>
//       import('./module/organization/organization.routes')
//         .then(m => m.ORGANIZATION_ROUTES)
//   },

//   // Job Management
//   {
//     path: 'jobs',
//     loadChildren: () =>
//       import('./module/jobs/jobs.routes')
//         .then(m => m.JOBS_ROUTES)
//   },

//   // Candidates
//   {
//     path: 'candidates',
//     loadChildren: () =>
//       import('./module/candidates/candidates.routes')
//         .then(m => m.CANDIDATE_ROUTES)
//   },

//   // Assessments
//   {
//     path: 'assessments',
//     loadChildren: () =>
//       import('./module/assessments/assessments.routes')
//         .then(m => m.ASSESSMENT_ROUTES)
//   },

//   // Question Bank
//   {
//     path: 'questions',
//     loadChildren: () =>
//       import('./module/question-bank/question-bank.routes')
//         .then(m => m.QUESTION_ROUTES)
//   },

//   // Interview Management
//   {
//     path: 'interviews',
//     loadChildren: () =>
//       import('./module/interview/interview.routes')
//         .then(m => m.INTERVIEW_ROUTES)
//   },

//   // Code Editor
//   {
//     path: 'code-editor',
//     loadChildren: () =>
//       import('./module/code-editor/code-editor.routes')
//         .then(m => m.CODE_EDITOR_ROUTES)
//   },

//   // Code Execution
//   {
//     path: 'submissions',
//     loadChildren: () =>
//       import('./module/execution/execution.routes')
//         .then(m => m.EXECUTION_ROUTES)
//   },

//   // AI Assistant
//   {
//     path: 'ai-assistant',
//     loadChildren: () =>
//       import('./module/ai-assistant/ai-assistant.routes')
//         .then(m => m.AI_ASSISTANT_ROUTES)
//   },

//   // Evaluation
//   {
//     path: 'evaluations',
//     loadChildren: () =>
//       import('./module/evaluation/evaluation.routes')
//         .then(m => m.EVALUATION_ROUTES)
//   },

//   // Reports
//   {
//     path: 'reports',
//     loadChildren: () =>
//       import('./module/reports/reports.routes')
//         .then(m => m.REPORT_ROUTES)
//   },

//   // Settings
//   {
//     path: 'settings',
//     loadChildren: () =>
//       import('./module/settings/settings.routes')
//         .then(m => m.SETTINGS_ROUTES)
//   },

  // Invalid route
  {
    path: '**',
    loadComponent: () => import('./pages/not-found/not-found').then(m => m.NotFound)
  }
];
