import { Component, OnInit } from '@angular/core';
import { ProductService } from './product.service';
import { Product } from './products';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { EditProduct } from '../dashboard/admin-dashboard/product-edit-model'; // ✅ FIX: Use actual component name

@Component({
  selector: 'product-list',
  standalone:false,
  templateUrl: './product-list.html'
})
export class ProductList implements OnInit {
  products: Product[] = [];

  constructor(
    private service: ProductService,
    private router: Router,
    private dialog: MatDialog // ✅ FIX: Inject dialog
  ) {}

  ngOnInit() {
    this.products = this.service.getAll();
  }

  openEditDialog(product: Product) {
    const dialogRef = this.dialog.open(EditProduct, {
      width: '500px',
      data: product
    });

    dialogRef.afterClosed().subscribe(updated => {
      if (updated) {
        const index = this.products.findIndex(p => p.id === updated.id);
        if (index !== -1) this.products[index] = updated;
        // Optionally call a service update here
      }
    });
  }

  delete(product: Product) {
    this.service.delete(product.id);
    this.products = this.service.getAll(); // refresh list
  }
}
