import { Component } from '@angular/core';

@Component({
  selector: 'app-men',
  standalone: false,
  templateUrl: './men.html',
  styleUrl: './men.css'
})
export class Men {

  menProducts = [
    { name: 'Men T-Shirt', price: 25.99, image: 'assets/men1.jpg' },
    { name: 'Men Jeans', price: 45.50, image: 'assets/men2.jpg' },
    { name: 'Men Sneakers', price: 60.00, image: 'assets/men3.jpg' }
  ];


}
