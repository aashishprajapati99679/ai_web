import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ToastrService } from '@openng/ngx-toastr';
import { apiError } from '../../../../core/api-error';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-forgot-password',
  imports: [FormsModule, RouterLink],
  templateUrl: './forgot-password.html',
  styleUrl: './forgot-password.scss',
})
export class ForgotPassword {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly toastr = inject(ToastrService);

  protected email = '';
  protected phoneNumber = '';
  protected readonly loading = signal(false);

  submitForm(): void {
    const email = this.email.trim();
    const phoneNumber = this.phoneNumber.trim();
    if (!email || !/^\d{10}$/.test(phoneNumber)) {
      this.toastr.error('Enter your email and 10-digit mobile number.');
      return;
    }
    this.loading.set(true);

    this.authService.forgotPassword({ email, phoneNumber }).subscribe({
      next: (response) => {
        this.loading.set(false);
        this.toastr.success(response.message);
        this.router.navigate(['/auth/reset-password'], { state: { email } });
      },
      error: (error) => {
        this.loading.set(false);
        this.toastr.error(apiError(error, 'Unable to send OTP.'), 'Failed to Send OTP');
      },
    });
  }
}
