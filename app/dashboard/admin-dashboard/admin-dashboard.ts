import { Component, OnInit } from '@angular/core';
import { DashboardService } from '../../services/dashboard.services';
import { MatDialog } from '@angular/material/dialog';
import { EditProduct } from './product-edit-model';
import { Product } from '../../products/products'; // or wherever your model is
import { products } from '../../products/products'; // mock data for now

@Component({
  selector: 'app-admin-dashboard',
  standalone: false,
  templateUrl: './admin-dashboard.html',
  styleUrls: ['./admin-dashboard.css'] // FIXED: styleUrls not styleUrl
})
export class AdminDashboard implements OnInit {

  stats = {
    users: 0,
    sales: 0,
    orders: 0
  };

  products: Product[] = products; // Use mock data for now

  constructor(
    private dashboardService: DashboardService,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.dashboardService.getStats().subscribe((data) => {
      this.stats = data;
    });
  }

  openEditDialog(product: Product) {
    const dialogRef = this.dialog.open(EditProduct, {
      width: '500px',
      data: product
    });

    dialogRef.afterClosed().subscribe((updatedProduct: Product) => {
      if (updatedProduct) {
        const index = this.products.findIndex(p => p.id === updatedProduct.id);
        if (index !== -1) {
          this.products[index] = updatedProduct;
          // TODO: Optional API call
        }
      }
    });
  }
}
