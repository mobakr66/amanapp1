import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Login } from './auth/login/login';
import { Register } from './auth/register/register';
import { ProductForm } from './products/product-form';
import { ProductList } from './products/product-list';


const routes: Routes = [
  // {
  //   path: 'login',
  //   loadChildren: () => import('./auth/login/login').then(m=> m.Login)
  // },

  { path: '',
    loadChildren: () => import('./user/user.module').then(m => m.UserModule)
  },

  {path: 'auth',
    loadChildren: () => import('./auth/auth.module').then(m => m.AuthModule)
  },
  {
  path: 'dashboard',
  loadChildren: () => import('./dashboard/dashboard-module').then(m => m.DashboardModule)
},
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'products', component: ProductList },
  { path: 'products/new', component: ProductForm },
  { path: 'products/edit/:id', component: ProductForm },

  { path: '', redirectTo: 'products', pathMatch: 'full' }

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}

