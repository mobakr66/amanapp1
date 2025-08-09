import { Component, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { CartService } from '../../services/cart.services';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common'; // ✅ Required for *ngFor and *ngIf
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [CommonModule, RouterModule],
  templateUrl: './home.html',
  styleUrls: ['./home.css'] // ✅ fixed typo here
})
export class Home implements AfterViewInit {
  @ViewChild('carousel', { static: false }) carousel!: ElementRef;

  constructor(private router: Router, private cart: CartService) {}


  productWidth: number = 0;

  products = [
    {
      id: 1,
      name: 'Nike Therma FIT Hooded',
      price: 120.50,
      image: 'Nike has imagined and created functional… (1).jpeg'
    },
    {
      id: 2,
      name: 'Harrington Jacket',
      price: 170.00,
      image: 'White Nike NOCTA Hoodie - JD Sports.jpeg'
    },
    {
      id: 3,
      name: 'Track Jacket',
      price: 270.00,
      image: 'Nike has imagined and created functional….jpeg'
    },
    {
      id: 4,
      name: 'Solo Swoosh',
      price: 150.20,
      image: 'Black Nike Foundation Full Zip Hoodie _ JD Sports UK.jpeg'
    },
      {
      id: 5,
      name: 'Harrington Jacket',
      price: 170.00,
      image: 'White Nike NOCTA Hoodie - JD Sports.jpeg'
    },
    {
      id: 6,
      name: 'Solo Swoosh 3',
      price: 150.20,
      image: 'Black Nike Foundation Full Zip Hoodie _ JD Sports UK.jpeg'
    }
  ];

  addToCart(product: any) {
    this.cart.addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: 1
    });
  }

  ngAfterViewInit() {
    const productEl = this.carousel.nativeElement.querySelector('.product');
    if (productEl) {
      this.productWidth = productEl.offsetWidth + 16; // account for gap
    }
  }

  scrollLeft() {
    this.carousel.nativeElement.scrollBy({ left: -this.productWidth, behavior: 'smooth' });
  }

  scrollRight() {
    this.carousel.nativeElement.scrollBy({ left: this.productWidth, behavior: 'smooth' });
  }
}
