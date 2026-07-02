import { Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Category } from '../../models/store';
import { StoreApiService } from '../../core/store-api.service';

@Component({
  selector: 'app-categories',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './categories.component.html',
  styleUrl: './categories.component.css'
})
export class CategoriesComponent implements OnInit {
  search = '';
  loading = signal(true);
  categories = signal<Category[]>([]);
  filteredCategories = signal<Category[]>([]);

  constructor(
    private readonly router: Router,
    private readonly storeApi: StoreApiService
  ) {}

  ngOnInit(): void {
    this.storeApi.getCategories().subscribe((categories) => {
      this.categories.set(categories);
      this.loading.set(false);
      this.applyFilters();
    });
  }

  applyFilters(): void {
    const term = this.search.toLowerCase().trim();
    this.filteredCategories.set(
      this.categories().filter((category) => category.name.toLowerCase().includes(term))
    );
  }

  openCreate(): void {
    this.router.navigate(['/categories/new']);
  }

  openEdit(category: Category): void {
    this.router.navigate(['/categories/edit', category.id]);
  }

  remove(category: Category): void {
    this.categories.set(this.categories().filter((item) => item.id !== category.id));
    this.applyFilters();
  }
}
