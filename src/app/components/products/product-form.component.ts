import { Component, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CanDeactivateComponent } from '../../core/unsaved-changes.guard';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './product-form.component.html',
  styleUrl: './product-form.component.css'
})
export class ProductFormComponent implements CanDeactivateComponent {
  isEditing = signal(false);
  changed = signal(false);

  form: any;

  constructor(
    private readonly fb: FormBuilder,
    readonly router: Router,
    private readonly route: ActivatedRoute
  ) {
    this.form = this.fb.nonNullable.group({
      title: ['', Validators.required],
      price: [0, Validators.required],
      description: ['', Validators.required],
      category: ['Tecnologia', Validators.required]
    });
    const id = this.route.snapshot.paramMap.get('id');
    this.isEditing.set(!!id);
    this.form.valueChanges.subscribe(() => this.changed.set(true));
  }

  canDeactivate(): boolean {
    if (!this.changed()) {
      return true;
    }
    return window.confirm('Ha alteracoes nao salvas. Deseja sair?');
  }

  submit(): void {
    this.changed.set(false);
    this.router.navigate(['/products']);
  }
}
