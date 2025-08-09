import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

@Injectable({ providedIn: 'root' })
export class CartService {
  private cartItemsSubject = new BehaviorSubject<CartItem[]>([]);
  cartItems$ = this.cartItemsSubject.asObservable();

  addToCart(item: CartItem) {
    const items = [...this.cartItemsSubject.value];
    const existing = items.find(i => i.id === item.id);
    if (existing) {
      existing.quantity += item.quantity;
    } else {
      items.push(item);
    }
    this.cartItemsSubject.next(items);
  }

  removeItem(id: number) {
    const updated = this.cartItemsSubject.value.filter(item => item.id !== id);
    this.cartItemsSubject.next(updated);
  }

  clearCart() {
    this.cartItemsSubject.next([]);
  }
}
