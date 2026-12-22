import { provideHttpClient } from '@angular/common/http';
import { ActivatedRoute, provideRouter, Router } from '@angular/router';
import { provideToastr } from '@openng/ngx-toastr';
import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { AuthService } from '../../services/auth.service';
import { ResetPassword } from './reset-password';

function create(data: Record<string, string> = {}) {
  TestBed.configureTestingModule({
    imports: [ResetPassword],
    providers: [
      provideRouter([{ path: '**', children: [] }]),
      provideHttpClient(),
      provideToastr(),
      { provide: ActivatedRoute, useValue: { snapshot: { data } } },
    ],
  });
  return TestBed.createComponent(ResetPassword);
}

function fill(element: HTMLElement, values: Record<string, string>) {
  for (const [name, value] of Object.entries(values)) {
    const input = element.querySelector<HTMLInputElement>(`[name=${name}]`)!;
    input.value = value;
    input.dispatchEvent(new Event('input'));
  }
  element.querySelector('form')!.dispatchEvent(new Event('submit'));
}

describe('ResetPassword', () => {
  it('should create', async () => {
    const fixture = create();
    await fixture.whenStable();
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('asks for an OTP in the forgot-password flow', async () => {
    const fixture = create();
    await fixture.whenStable();
    expect(fixture.nativeElement.textContent).toContain('Verify OTP');
    expect(fixture.nativeElement.querySelector('[name=currentPassword]')).toBeNull();
  });

  describe('change mode (signed in)', () => {
    it('asks for the current password instead of an OTP', async () => {
      const fixture = create({ mode: 'change' });
      await fixture.whenStable();
      const element = fixture.nativeElement as HTMLElement;
      expect(element.textContent).toContain('Change Password');
      expect(element.textContent).not.toContain('Verify OTP');
      expect(element.querySelector('[name=currentPassword]')).toBeTruthy();
    });

    it('rejects mismatched passwords without calling the API', async () => {
      const fixture = create({ mode: 'change' });
      const change = vi.spyOn(TestBed.inject(AuthService), 'changePassword');
      await fixture.whenStable();
      fill(fixture.nativeElement, { currentPassword: 'old-password', newPassword: 'new-password', confirmPassword: 'other-password' });
      await fixture.whenStable();

      expect(change).not.toHaveBeenCalled();
      expect(fixture.nativeElement.textContent).toContain('Passwords do not match');
    });

    it('changes the password, then returns to login', async () => {
      const fixture = create({ mode: 'change' });
      const change = vi.spyOn(TestBed.inject(AuthService), 'changePassword').mockReturnValue(of({ message: 'done' }));
      const navigate = vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);
      await fixture.whenStable();
      fill(fixture.nativeElement, { currentPassword: 'old-password', newPassword: 'new-password', confirmPassword: 'new-password' });

      expect(change).toHaveBeenCalledWith('old-password', 'new-password');
      expect(navigate).toHaveBeenCalledWith(['/auth/login']);
    });
  });
});
