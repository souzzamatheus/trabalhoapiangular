import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { ShellComponent } from './components/layout/shell.component';
import { ProductsComponent } from './components/products/products.component';
import { ProductFormComponent } from './components/products/product-form.component';
import { CategoriesComponent } from './components/categories/categories.component';
import { CategoryFormComponent } from './components/categories/category-form.component';
import { authGuard } from './core/auth.guard';
import { unsavedChangesGuard } from './core/unsaved-changes.guard';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  {
    path: '',
    component: ShellComponent,
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'products', pathMatch: 'full' },
      { path: 'products', component: ProductsComponent },
      { path: 'products/new', component: ProductFormComponent, canDeactivate: [unsavedChangesGuard] },
      { path: 'products/edit/:id', component: ProductFormComponent, canDeactivate: [unsavedChangesGuard] },
      { path: 'categories', component: CategoriesComponent },
      { path: 'categories/new', component: CategoryFormComponent, canDeactivate: [unsavedChangesGuard] },
      { path: 'categories/edit/:id', component: CategoryFormComponent, canDeactivate: [unsavedChangesGuard] }
    ]
  },
  { path: '**', redirectTo: 'login' }
];
