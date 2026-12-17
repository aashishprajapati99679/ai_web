import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';
import { ToastrService } from '@openng/ngx-toastr';
import { apiError } from '../../../../core/api-error';
import { AuthService } from '../../services/auth.service';

@Component({
  imports: [RouterLink, FormsModule],
  selector: 'app-login',
  styleUrl: './login.scss',
  templateUrl: './login.html',
})
export class Login {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly toastr = inject(ToastrService);

  protected email = '';
  protected password = '';
  protected readonly loading = signal(false);

  login(): void {
    if (!this.email.trim() || !this.password) {
      this.toastr.error('Email and password are required.');
      return;
    }
    this.loading.set(true);

    this.authService.login({ email: this.email.trim(), password: this.password }).subscribe({
      next: (response) => {
        this.loading.set(false);
        this.toastr.success(response.message, 'Login Successful');
        this.router.navigate(['/dashboard']);
      },
      error: (error) => {
        this.loading.set(false);
        this.toastr.error(apiError(error, 'Login failed'));
      },
    });
  }
}
