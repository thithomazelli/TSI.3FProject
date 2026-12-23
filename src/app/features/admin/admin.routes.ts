import { Routes } from '@angular/router';

export const adminRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./admin-shell.component').then((m) => m.AdminShellComponent),
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'general' },
      {
        path: 'general',
        data: { sectionOrder: 0 },
        loadComponent: () =>
          import('./sections/general-section.component').then((m) => m.GeneralSectionComponent),
      },
      {
        path: 'planning',
        data: { sectionOrder: 1 },
        loadComponent: () =>
          import('./sections/planning-section.component').then((m) => m.PlanningSectionComponent),
      },
      {
        path: 'timeline',
        data: { sectionOrder: 2 },
        loadComponent: () =>
          import('./sections/timeline-section.component').then((m) => m.TimelineSectionComponent),
      },
      {
        path: 'accounts',
        data: { sectionOrder: 3 },
        loadComponent: () =>
          import('./sections/accounts-section.component').then((m) => m.AccountsSectionComponent),
      },
      {
        path: 'discord',
        data: { sectionOrder: 4 },
        loadComponent: () =>
          import('./sections/discord-section.component').then((m) => m.DiscordSectionComponent),
      },
      {
        path: 'performance',
        data: { sectionOrder: 5 },
        loadComponent: () =>
          import('./sections/performance-section.component').then(
            (m) => m.PerformanceSectionComponent,
          ),
      },
      {
        path: 'files',
        data: { sectionOrder: 6 },
        loadComponent: () =>
          import('./sections/files-section.component').then((m) => m.FilesSectionComponent),
      },
    ],
  },
];
