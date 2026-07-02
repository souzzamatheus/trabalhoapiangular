import { Component, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  form: any;
  error = signal<string | null>(null);
  loading = signal(false);

  constructor(
    private readonly authService: AuthService,
    private readonly router: Router,
    private readonly fb: FormBuilder
  ) {
    this.form = this.fb.nonNullable.group({
      email: ['admin@mail.com', [Validators.required, Validators.email]],
      password: ['changeme', Validators.required]
    });
  }

  submit(): void {
    if (this.form.invalid || this.loading()) {
      return;
    }

    this.error.set(null);
    this.loading.set(true);
    const values = this.form.getRawValue() as { email: string; password: string };

    this.authService.login(values.email, values.password).subscribe((ok) => {
      this.loading.set(false);

      if (!ok) {
        this.error.set('Informe e-mail e senha validos.');
        return;
      }

      this.router.navigate(['/products']);
    });
  }
}
