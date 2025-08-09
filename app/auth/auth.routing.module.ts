import { Home } from "../user/home/home";
import { Login } from "./login/login";


import {NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Register } from "./register/register";
const routes:Routes =[
  {path:'',component:Home,
    children: [

      {path:'login',component:Login},
      {path:'register',component:Register}
    ]
  }
]
@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AuthRoutingModule{

}
