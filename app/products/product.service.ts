import { Injectable } from '@angular/core';
import { Product} from './products';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private products :Product[] = [   {
      id: 1,
      title: 'Nike Therma FIT Hooded',
      price: 120.50,
      image: 'Nike has imagined and created functional… (1).jpeg'
    },
    {
      id: 2,
      title: 'Harrington Jacket',
      price: 170.00,
      image: 'White Nike NOCTA Hoodie - JD Sports.jpeg'
    },
    {
      id: 3,
      title: 'Track Jacket',
      price: 270.00,
      image: 'Nike has imagined and created functional….jpeg'
    },
    {
      id: 4,
      title: 'Solo Swoosh',
      price: 150.20,
      image: 'Black Nike Foundation Full Zip Hoodie _ JD Sports UK.jpeg'
    },
      {
      id: 5,
      title: 'Harrington Jacket',
      price: 170.00,
      image: 'White Nike NOCTA Hoodie - JD Sports.jpeg'
    },
    {
      id: 6,
      title: 'Solo Swoosh 3',
      price: 150.20,
      image: 'Black Nike Foundation Full Zip Hoodie _ JD Sports UK.jpeg'
    }]

  getAll() {
    return this.products;
  }

  getById(id: number) {
    return this.products.find(p => p.id === id);
  }

  create(product: Product) {
    product.id = Date.now(); // simple fake ID
    this.products.push(product);
  }

  update(id: number, updated: Product) {
    const index = this.products.findIndex(p => p.id === id);
    if (index !== -1) this.products[index] = updated;
  }

  delete(id: number) {
    this.products = this.products.filter(p => p.id !== id);
  }
}
