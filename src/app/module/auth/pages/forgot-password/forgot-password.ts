
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ToastrService } from '@openng/ngx-toastr';

import { AuthService } from '../../services/auth.service';
import { ForgotPasswordRequest } from '../../models/auth.model';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './forgot-password.html',
  styleUrl: './forgot-password.scss',
})
export class ForgotPassword {

  email: string = '';
  mobile: string = '';
  loading: boolean = false;

  constructor(private authService: AuthService, private toastr: ToastrService) {}

  submitForm(): void {

    if (!this.email.trim() || !this.mobile.trim()) {
      this.toastr.error('Email and mobile number are required.');
      return;
    }

    this.loading = true;

    const requestData: ForgotPasswordRequest = {
      email: this.email.trim(),
      mobile: this.mobile.trim()
    };

    this.authService.forgotPassword(requestData).subscribe({

      next: (response) => {
        this.loading = false;

        this.toastr.success(
          response.message,
          'OTP Sent Successfully'
        );
      },

      error: (error) => {
        this.loading = false;

        this.toastr.error(
          error.error?.message || 'Unable to send OTP.',
          'Failed to Send OTP'
        );
      }

    });
  }
}
