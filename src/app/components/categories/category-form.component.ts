import { Component, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CanDeactivateComponent } from '../../core/unsaved-changes.guard';

@Component({
  selector: 'app-category-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './category-form.component.html',
  styleUrl: './category-form.component.css'
})
export class CategoryFormComponent implements CanDeactivateComponent {
  isEditing = signal(false);
  changed = signal(false);

  form: any;

  constructor(
    private readonly fb: FormBuilder,
    readonly router: Router,
    private readonly route: ActivatedRoute
  ) {
    this.form = this.fb.nonNullable.group({
      name: ['', Validators.required],
      image: ['https://picsum.photos/200', Validators.required]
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
    this.router.navigate(['/categories']);
  }
}
