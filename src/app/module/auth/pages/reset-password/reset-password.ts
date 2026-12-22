import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ToastrService } from '@openng/ngx-toastr';
import { apiError } from '../../../../core/api-error';
import { AuthService } from '../../services/auth.service';

@Component({
  imports: [FormsModule, RouterLink],
  selector: 'app-reset-password',
  styleUrl: './reset-password.scss',
  templateUrl: './reset-password.html',
})
export class ResetPassword implements OnInit {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly toastr = inject(ToastrService);

  // the protected /change-password route loads this component too, for signed-in users
  private readonly changeMode = inject(ActivatedRoute).snapshot.data['mode'] === 'change';

  // handed over by the forgot-password page
  private readonly email: string = history.state?.email ?? '';
  private resetToken = '';

  protected currentPassword = '';
  protected otp = '';
  protected newPassword = '';
  protected confirmPassword = '';
  protected readonly step = signal<'otp' | 'password' | 'change'>(this.changeMode ? 'change' : 'otp');
  protected readonly loading = signal(false);
  protected readonly errorMessage = signal('');

  ngOnInit(): void {
    if (!this.changeMode && !this.email) {
      this.router.navigate(['/auth/forgot-password']);
    }
  }

  verifyOtp(): void {
    if (!/^\d{6}$/.test(this.otp)) {
      this.errorMessage.set('Enter a valid 6-digit OTP');
      return;
    }
    this.loading.set(true);
    this.errorMessage.set('');
    this.authService.verifyResetOtp(this.email, this.otp).subscribe({
      next: (response) => {
        this.loading.set(false);
        this.resetToken = response.resetToken;
        this.toastr.success(response.message);
        this.step.set('password');
      },
      error: (error) => {
        this.loading.set(false);
        this.errorMessage.set(apiError(error, 'Unable to verify OTP'));
      },
    });
  }

  updatePassword(): void {
    if (this.newPassword.length < 8 || this.newPassword.length > 20) {
      this.errorMessage.set('Password must be 8 to 20 characters');
      return;
    }
    if (this.newPassword !== this.confirmPassword) {
      this.errorMessage.set('Passwords do not match');
      return;
    }
    this.loading.set(true);
    this.errorMessage.set('');
    this.authService.resetPassword(this.resetToken, this.newPassword).subscribe({
      next: (response) => {
        this.loading.set(false);
        this.toastr.success(response.message);
        this.router.navigate(['/auth/login']);
      },
      error: (error) => {
        this.loading.set(false);
        this.errorMessage.set(apiError(error, 'Unable to reset password'));
      },
    });
  }

  /** Signed-in user: current password instead of an OTP. The server ends every session, so sign in again. */
  changePassword(): void {
    if (!this.currentPassword) {
      this.errorMessage.set('Enter your current password');
      return;
    }
    if (this.newPassword.length < 8 || this.newPassword.length > 20) {
      this.errorMessage.set('Password must be 8 to 20 characters');
      return;
    }
    if (this.newPassword !== this.confirmPassword) {
      this.errorMessage.set('Passwords do not match');
      return;
    }
    if (this.newPassword === this.currentPassword) {
      this.errorMessage.set('New password must be different from the current one');
      return;
    }
    this.loading.set(true);
    this.errorMessage.set('');
    this.authService.changePassword(this.currentPassword, this.newPassword).subscribe({
      next: (response) => {
        this.loading.set(false);
        this.authService.clearSession();
        this.toastr.success(response.message);
        this.router.navigate(['/auth/login']);
      },
      error: (error) => {
        this.loading.set(false);
        this.errorMessage.set(apiError(error, 'Unable to change password'));
      },
    });
  }

  /** The OTP and reset token are single-use, so going back means asking for a new OTP. */
  goBack(): void {
    this.router.navigate(['/auth/forgot-password']);
  }
}
