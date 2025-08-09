import { Header } from "./header/header";
import { Women } from "./women/women";
import { Men } from "./men/men";
import { Home } from "./home/home";
import { About } from "./about/about";
import { Sale } from "./sale/sale";

import { Blog } from "./blog/blog";
import { Contact } from "./contact/contact";
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Brands } from "./brands/brands";
import { Cart } from "./cart/cart";
import { AdminDashboard } from "../dashboard/admin-dashboard/admin-dashboard";

const routes:Routes =[
  {path:'',component:Home},

      {path:'header',component:Header},
      {path:'men',component:Men},
      {path:'women',component:Women},
      {path:'sale',component:Sale},
      {path:'about',component:About},
      {path:'blog',component:Blog},
      {path:'admin',component:AdminDashboard},
      {path:'contact',component:Contact},
      {path:'brands',component:Brands},
      {path:'cart',component:Cart},


]
@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class UserRoutingModule {}
