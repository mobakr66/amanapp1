import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { AdminDashboard } from './admin-dashboard/admin-dashboard';
import { UserDashboard} from './user-dashboard/user-dashboard';
import { RoleGuard } from '../auth/role-guard'; // You'll write this next


const routes: Routes = [
  {
    path: 'admin',
    component: AdminDashboard,
    canActivate: [RoleGuard],
    data: { expectedRole: 'admin' }
  },
  {
    path: 'user',
    component: UserDashboard,
    canActivate: [RoleGuard],
    data: { expectedRole: 'user' }
  },

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DashboardRoutingModule {}

