import { Routes } from '@angular/router';
import { Posts } from './posts/posts';
import { RoleManagementPage } from './role-management/manage-roles/manage-roles';
import { permissionGuard } from './guards/permissions.guard';

export const routes: Routes = [
  { path: '', loadChildren: () => import('./login/login.routes').then((m) => m.loginRoutes) },
  {
    path: 'posts',
    component: Posts,
    // canMatch: [permissionGuard({ moduleId: 'noc', permissions: ['view'] })],
  },
  { path: 'roles', component: RoleManagementPage },
];
