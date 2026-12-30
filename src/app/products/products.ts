import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ProductService } from '../services/product.service';

@Component({
  selector: 'app-products',
  imports: [],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Products implements OnInit {

  products: any[] = [];

  constructor(
    private productService: ProductService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.getAllProducts();
  }

  getAllProducts(): void {
    this.productService.getAllProducts().subscribe({
      next: (resp: any) => {

        console.log("API Response:", resp);

        this.products = resp;

        console.log("Nombre de produits:", this.products.length);

        // Force la mise à jour du HTML
        this.cdr.detectChanges();
      },
      error: (err: any) => {
        console.error("Error loading products:", err);
      }
    });
  }

  handleDelete(product: any): void {
    const confirmation = confirm("Do you want to delete?");

    if (confirmation) {
      this.productService.deleteProduct(product).subscribe({
        next: () => {
          this.getAllProducts();
        },
        error: (err: any) => {
          console.error("Error deleting product:", err);
        }
      });
    }
  }
}
