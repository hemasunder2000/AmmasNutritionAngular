import { Routes } from '@angular/router';
import { HomePageComponent } from './pages/home/home-page.component';
import { roleGuard } from './guards/role.guard';

export const APP_ROUTES: Routes = [
  { path: '', component: HomePageComponent },
  { path: 'menu', loadComponent: () => import('./pages/menu/menu-page.component').then(m => m.MenuPageComponent) },
  { path: 'b2b', loadComponent: () => import('./pages/b2b/b2b-page.component').then(m => m.B2BPageComponent) },
  { path: 'contact', loadComponent: () => import('./pages/contact/contact-page.component').then(m => m.ContactPageComponent) },
  { path: 'login', loadComponent: () => import('./pages/login/login-page.component').then(m => m.LoginPageComponent) },
  { path: 'faq', loadComponent: () => import('./pages/faq/faq-page.component').then(m => m.FaqPageComponent) },
  { path: 'privacy', loadComponent: () => import('./pages/privacy/privacy-page.component').then(m => m.PrivacyPageComponent) },
  { path: 'tracking', loadComponent: () => import('./pages/order-tracking/order-tracking-page.component').then(m => m.OrderTrackingPageComponent) },
  {
    path: 'admin',
    canActivate: [roleGuard],
    data: { role: 'admin' },
    loadComponent: () => import('./pages/admin/admin-layout.component').then(m => m.AdminLayoutComponent),
    children: [
      { path: '', loadComponent: () => import('./pages/admin/admin-dashboard.component').then(m => m.AdminDashboardComponent) },
      { path: 'orders', loadComponent: () => import('./pages/admin/admin-orders.component').then(m => m.AdminOrdersComponent) },
      { path: 'b2b', loadComponent: () => import('./pages/admin/admin-b2b.component').then(m => m.AdminB2BComponent) },
      { path: 'users', loadComponent: () => import('./pages/admin/admin-users.component').then(m => m.AdminUsersComponent) },
      { path: 'loyalty', loadComponent: () => import('./pages/admin/admin-loyalty.component').then(m => m.AdminLoyaltyComponent) },
      { path: 'assignments', loadComponent: () => import('./pages/admin/admin-assignments.component').then(m => m.AdminAssignmentsComponent) },
      { path: 'agents', loadComponent: () => import('./pages/admin/admin-agents.component').then(m => m.AdminAgentsComponent) },
      { path: 'support', loadComponent: () => import('./pages/admin/admin-support.component').then(m => m.AdminSupportComponent) }
    ]
  },
  { path: 'agent', canActivate: [roleGuard], data: { role: 'agent' }, loadComponent: () => import('./pages/agent/agent-dashboard.component').then(m => m.AgentDashboardComponent) },
  { path: 'account', canActivate: [roleGuard], data: { role: 'customer' }, loadComponent: () => import('./pages/customer/customer-dashboard.component').then(m => m.CustomerDashboardComponent) },
  { path: '**', loadComponent: () => import('./pages/not-found/not-found.component').then(m => m.NotFoundComponent) }
];
