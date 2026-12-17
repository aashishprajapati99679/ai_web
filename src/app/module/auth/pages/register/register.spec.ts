import { of } from 'rxjs';
import { ToastrService } from '@openng/ngx-toastr';
import { AuthService } from '../../services/auth.service';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { provideToastr } from '@openng/ngx-toastr';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Register } from './register';

describe('Register', () => {
  let component: Register;
  let fixture: ComponentFixture<Register>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Register],
      providers: [provideRouter([]), provideHttpClient(), provideToastr()],
    }).compileComponents();

    fixture = TestBed.createComponent(Register);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('names the missing fields, then submits once they are filled', async () => {
    const element = fixture.nativeElement as HTMLElement;
    const toastr = vi.spyOn(TestBed.inject(ToastrService), 'error');
    const register = vi.spyOn(TestBed.inject(AuthService), 'register').mockReturnValue(of({ message: 'sent' }));
    const submit = () => element.querySelector('form')!.dispatchEvent(new Event('submit'));

    submit();
    expect(toastr.mock.calls[0][0]).toContain('Job Role');

    for (const control of element.querySelectorAll<HTMLInputElement>('[required]')) {
      if (control.type === 'checkbox') {
        control.click();
        continue;
      }
      if (control instanceof HTMLSelectElement) {
        control.selectedIndex = 0;
      } else {
        const samples: Record<string, string> = { number: '2', email: 'a@b.com', 'datetime-local': '2026-12-25T16:57' };
        control.value = samples[control.type] ?? 'sample';
      }
      control.dispatchEvent(new Event(control instanceof HTMLSelectElement ? 'change' : 'input'));
    }
    const file = element.querySelector<HTMLInputElement>('input[type=file]')!;
    Object.defineProperty(file, 'files', { value: [new File(['%PDF-'], 'cv.pdf', { type: 'application/pdf' })] });
    file.dispatchEvent(new Event('change'));
    await fixture.whenStable();

    submit();
    expect(register).toHaveBeenCalledOnce();
  });
});
