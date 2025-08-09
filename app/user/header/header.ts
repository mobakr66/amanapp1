import { Component, ElementRef, HostListener, OnInit } from '@angular/core';

import { AuthService } from '../../services/auth.services';
import { CartService,CartItem } from '../../services/cart.services';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';



@Component({
  selector: 'user-header',
  standalone: false,
  templateUrl: './header.html',
  styleUrls: ['./header.css']
})
export class Header {

  menuOpen = false;
  userDropdownOpen = false;
  cartItems: CartItem[] = [];
  totalItems = 0;
  totalPrice = 0;
  dropdownOpen = false;



  ngOnInit(): void {
    this.cart.cartItems$.subscribe(items => {
      this.cartItems = items;
      this.totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
      this.totalPrice = items.reduce((sum, item) => sum + item.quantity * item.price, 0);
    });
  }

  toggleCartDropdown() {
    this.dropdownOpen = !this.dropdownOpen;
  }

  removeFromCart(id: number) {
    this.cart.removeItem(id);
  }
  

  constructor(
    private eRef: ElementRef,
    private router: Router,
    private auth: AuthService, // ✅ Inject AuthService
    private cart: CartService
  ) {}

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }

  toggleUserDropdown() {
    this.userDropdownOpen = !this.userDropdownOpen;
  }

  logout() {
    this.auth.logout(); // ✅ Use AuthService method
    this.userDropdownOpen = false;
    this.router.navigate(['/login']);
  }

  @HostListener('document:click', ['$event'])
  clickOutside(event: Event) {
    if (!this.eRef.nativeElement.contains(event.target)) {
      this.userDropdownOpen = false;
    }
  }
}
