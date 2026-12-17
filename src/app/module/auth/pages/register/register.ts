import { Component, inject, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ToastrService } from '@openng/ngx-toastr';
import { JOB_ROLES } from '../../../../core/job-roles';
import { apiError } from '../../../../core/api-error';
import { AuthService } from '../../services/auth.service';
import { Field, SECTIONS } from './register.fields';

const MAX_RESUME_BYTES = 5 * 1024 * 1024;

@Component({
  imports: [FormsModule, RouterLink],
  selector: 'app-register',
  styleUrl: './register.scss',
  templateUrl: './register.html',
})
export class Register {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly toastr = inject(ToastrService);

  protected readonly sections = SECTIONS;
  protected readonly model: Record<string, string | number | boolean | null> = {};
  protected resume: File | null = null;

  constructor() {
    // the home page and sidebar link here with a role already chosen
    const role = inject(ActivatedRoute).snapshot.queryParamMap.get('role');
    if (role && JOB_ROLES.includes(role)) this.model['jobRole'] = role;
  }
  protected otp = '';
  protected readonly step = signal<'form' | 'otp'>('form');
  protected readonly loading = signal(false);

  selectResume(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0] ?? null;
    if (file && (file.type !== 'application/pdf' || file.size > MAX_RESUME_BYTES)) {
      this.toastr.error('Resume must be a PDF of at most 5 MB');
      input.value = '';
      this.resume = null;
      return;
    }
    this.resume = file;
  }

  register(form: NgForm): void {
    const missing = this.sections
      .flatMap((section) => section.fields)
      .filter((field) => form.controls[field.key]?.invalid)
      .map((field) => field.label);
    if (!this.resume) missing.push('Resume');

    if (missing.length || !this.resume) {
      form.control.markAllAsTouched();
      this.toastr.error(missing.join(', '), 'Please fill in');
      return;
    }
    this.loading.set(true);
    this.authService.register(this.toFormData(this.resume)).subscribe({
      next: (response) => {
        this.loading.set(false);
        this.toastr.success(response.message);
        this.step.set('otp');
      },
      error: (error) => {
        this.loading.set(false);
        this.toastr.error(apiError(error, 'Registration failed'));
      },
    });
  }

  verify(): void {
    if (!/^\d{6}$/.test(this.otp)) {
      this.toastr.error('Enter a valid 6-digit OTP');
      return;
    }
    this.loading.set(true);
    this.authService.verifyRegistration(String(this.model['phoneNumber']), this.otp).subscribe({
      next: (response) => {
        this.loading.set(false);
        this.toastr.success(response.message);
        this.router.navigate(['/auth/login']);
      },
      error: (error) => {
        this.loading.set(false);
        this.toastr.error(apiError(error, 'Unable to verify OTP'));
      },
    });
  }

  edit(): void {
    this.otp = '';
    this.step.set('form');
  }

  /** Blank fields are left out; lists and the date are converted to what the API expects. */
  private toFormData(resume: File): FormData {
    const data = new FormData();
    for (const field of this.sections.flatMap((section) => section.fields)) {
      const value = this.toValue(field);
      if (value) data.append(field.key, value);
    }
    data.append('resume', resume);
    return data;
  }

  private toValue(field: Field): string {
    const value = this.model[field.key];
    if (value === undefined || value === null || value === '') return '';
    if (field.list) {
      const items = String(value).split(',').map((item) => item.trim()).filter(Boolean);
      return items.length ? JSON.stringify(items) : '';
    }
    if (field.type === 'datetime-local') return new Date(String(value)).toISOString();
    return String(value);
  }
}
