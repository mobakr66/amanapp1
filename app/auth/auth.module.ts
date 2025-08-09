// auth.module.ts (or wherever Register component is declared)
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common'; // <-- import this
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Register } from './register/register';
import { AuthRoutingModule } from './auth.routing.module';
import { Login } from './login/login';
import { Auth } from './auth';
import { RouterModule } from '@angular/router';

@NgModule({
  declarations: [
    Register,
    Login,
    Auth
  ],
  imports: [
    CommonModule,
    AuthRoutingModule,
    ReactiveFormsModule,
    FormsModule,
    RouterModule
  ],
  exports: [Auth]
})
export class AuthModule {}

