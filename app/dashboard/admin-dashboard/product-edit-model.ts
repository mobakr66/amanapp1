import { Component, Inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Product } from '../../products/products';


@Component({
  selector: 'product-edit-model',
  standalone:false,
  templateUrl: './product-edit-model.html'
})
export class EditProduct {
  form: FormGroup;

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<EditProduct>,
    @Inject(MAT_DIALOG_DATA) public data: Product
  ) {
    this.form = this.fb.group({
      title: [data.title, Validators.required],
      price: [data.price, [Validators.required, Validators.min(0)]],
      image: [data.image],

    });
  }

  save() {
    if (this.form.valid) {
      const updatedProduct: Product = { ...this.data, ...this.form.value };
      this.dialogRef.close(updatedProduct);
    }
  }

  close() {
    this.dialogRef.close();
  }
}
