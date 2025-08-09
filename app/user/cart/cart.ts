import { Component } from '@angular/core';
import { CartService, CartItem } from '../../services/cart.services';
import { Injectable } from '@angular/core';

@Component({
  selector: 'app-cart',
  standalone: false,
  templateUrl: './cart.html',
  styleUrl: './cart.css'
})
@Injectable({ providedIn: 'root' })
export class Cart {
    cartItems: CartItem[] = [];
  total = 0;

  constructor(private cart: CartService) {}

  ngOnInit(): void {
    this.cart.cartItems$.subscribe(items => {
      this.cartItems = items;
      this.total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    });
  }

  removeItem(id: number) {
    this.cart.removeItem(id);
  }

  clearCart() {
    this.cart.clearCart();
  }
}
