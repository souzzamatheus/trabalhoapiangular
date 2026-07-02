import { Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Category, Product } from '../../models/store';
import { StoreApiService } from '../../core/store-api.service';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css'
})
export class ProductsComponent implements OnInit {
  search = '';
  selectedCategory = 'all';
  loading = signal(true);
  products = signal<Product[]>([]);
  categories: Category[] = [];
  filteredProducts = signal<Product[]>([]);

  constructor(
    private readonly router: Router,
    private readonly storeApi: StoreApiService
  ) {}

  ngOnInit(): void {
    this.storeApi.getProducts().subscribe((products) => {
      this.products.set(products);
      this.categories = this.getUniqueCategories(products);
      this.loading.set(false);
      this.applyFilters();
    });
  }

  applyFilters(): void {
    const term = this.search.toLowerCase().trim();
    this.filteredProducts.set(
      this.products().filter((product) => {
        const matchText =
          product.title.toLowerCase().includes(term) ||
          product.description.toLowerCase().includes(term);
        const matchCategory =
          this.selectedCategory === 'all' || product.category.name === this.selectedCategory;
        return matchText && matchCategory;
      })
    );
  }

  openCreate(): void {
    this.router.navigate(['/products/new']);
  }

  openEdit(product: Product): void {
    this.router.navigate(['/products/edit', product.id]);
  }

  remove(product: Product): void {
    this.products.set(this.products().filter((item) => item.id !== product.id));
    this.categories = this.getUniqueCategories(this.products());
    this.applyFilters();
  }

  private getUniqueCategories(products: Product[]): Category[] {
    const categories = new Map<number, Category>();
    products.forEach((product) => categories.set(product.category.id, product.category));
    return Array.from(categories.values());
  }
}
