import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UserRoutingModule } from "./user.routing.module";


import { RouterModule } from "@angular/router";
import { About } from "./about/about";
import { Blog } from "./blog/blog";
import { Brands } from "./brands/brands";
import { Children } from "./children/children";
import { Contact } from "./contact/contact";
import { Men } from "./men/men";

import { Sale } from "./sale/sale";
import { Women } from "./women/women";
import { Header } from "./header/header";
import { Cart } from './cart/cart';


@NgModule({
  declarations: [
    Header, About, Blog, Brands, Children, Contact,Men, Sale, Women, Cart
  ],
  imports: [
    CommonModule,
    UserRoutingModule,
    RouterModule,
  ],
  exports:[Header],

})
export class UserModule { }
