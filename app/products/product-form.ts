import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from './product.service';
import { Product } from './products';

@Component({
  selector: 'product-form',
  standalone:false,
  templateUrl: './product-form.html'
})
export class ProductForm {
  product: Product = { id: 0, title: '', price: 0, image: '' };
  isEdit = false;

  constructor(
    private service: ProductService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      const found = this.service.getById(id);
      if (found) {
        this.product = { ...found };
        this.isEdit = true;
      }
    }
  }

  save() {
    if (this.isEdit) {
      this.service.update(this.product.id, this.product);
    } else {
      this.service.create(this.product);
    }

    this.router.navigate(['/admin/products']);
  }
}
