import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, map, Observable, of } from 'rxjs';
import { Category, Product } from '../models/store';

@Injectable({ providedIn: 'root' })
export class StoreApiService {
  private readonly baseUrl = 'https://api.escuelajs.co/api/v1';

  private readonly fallbackCategories: Category[] = [
    { id: 1, name: 'Clothes', image: 'https://picsum.photos/seed/clothes/500/320' },
    { id: 2, name: 'Electronics', image: 'https://picsum.photos/seed/electronics/500/320' },
    { id: 3, name: 'Furniture', image: 'https://picsum.photos/seed/furniture/500/320' }
  ];

  private readonly fallbackProducts: Product[] = [
    {
      id: 1,
      title: 'Notebook Gamer',
      price: 5999,
      description: 'Laptop de alto desempenho para estudo, trabalho e jogos.',
      category: this.fallbackCategories[1],
      images: ['https://picsum.photos/seed/notebook/500/320']
    },
    {
      id: 2,
      title: 'Cadeira Ergonomica',
      price: 899,
      description: 'Conforto ideal para longas jornadas no computador.',
      category: this.fallbackCategories[2],
      images: ['https://picsum.photos/seed/chair/500/320']
    },
    {
      id: 3,
      title: 'Jaqueta Casual',
      price: 249,
      description: 'Produto de moda cadastrado para demonstracao do catalogo.',
      category: this.fallbackCategories[0],
      images: ['https://picsum.photos/seed/jacket/500/320']
    }
  ];

  constructor(private readonly http: HttpClient) {}

  getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.baseUrl}/products`).pipe(
      map((products) => products.slice(0, 24).map((product) => this.normalizeProduct(product))),
      catchError(() => of(this.fallbackProducts))
    );
  }

  getCategories(): Observable<Category[]> {
    return this.http.get<Category[]>(`${this.baseUrl}/categories`).pipe(
      map((categories) => categories.slice(0, 12).map((category) => this.normalizeCategory(category))),
      catchError(() => of(this.fallbackCategories))
    );
  }

  private normalizeProduct(product: Product): Product {
    return {
      ...product,
      category: this.normalizeCategory(product.category),
      images: this.normalizeImages(product.images, product.id)
    };
  }

  private normalizeCategory(category: Category): Category {
    return {
      ...category,
      image: this.cleanImage(category.image, `category-${category.id}`)
    };
  }

  private normalizeImages(images: string[] | undefined, seed: number): string[] {
    const firstImage = images?.[0];
    return [this.cleanImage(firstImage, `product-${seed}`)];
  }

  private cleanImage(image: string | undefined, seed: string): string {
    if (!image) {
      return `https://picsum.photos/seed/${seed}/500/320`;
    }

    return image.replace(/^\["?/, '').replace(/"?\]$/, '').replaceAll('"', '');
  }
}
