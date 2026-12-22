import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Navbar } from './navbar';

describe('Navbar', () => {
  let component: Navbar;
  let fixture: ComponentFixture<Navbar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Navbar],
      providers: [provideRouter([]), provideHttpClient()],
    }).compileComponents();

    fixture = TestBed.createComponent(Navbar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('signed in', () => {
    beforeEach(() => {
      localStorage.setItem('ai_web.session', JSON.stringify({
        accessToken: 'a', refreshToken: 'r', expiresAt: Date.now() + 60_000,
        user: { id: 1, email: 'a@b.com', firstName: 'Ashish', lastName: 'Singh', role: 'user' },
      }));
    });
    afterEach(() => localStorage.clear());

    it('opens a profile menu with only change password and logout', async () => {
      const fresh = TestBed.createComponent(Navbar);
      await fresh.whenStable();
      const element = fresh.nativeElement as HTMLElement;
      expect(element.textContent).not.toContain('Sign in');

      element.querySelector<HTMLButtonElement>('.avatar')!.click();
      await fresh.whenStable();

      expect(element.querySelector('.avatar')!.textContent).toContain('AS');
      const items = [...element.querySelectorAll('[role=menuitem]')].map((item) => item.textContent!.trim());
      expect(items).toEqual(['Change Password', 'Logout']);
    });
  });
});
