import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter, map } from 'rxjs';
import { AuthService } from '../../module/auth/services/auth.service';

@Component({
  imports: [RouterLink],
  selector: 'app-navbar',
  styleUrl: './navbar.scss',
  templateUrl: './navbar.html',
})
export class Navbar {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  // signing in and out both navigate, so re-read the session after each navigation
  private readonly navigation = toSignal(
    this.router.events.pipe(filter((event) => event instanceof NavigationEnd), map((event) => event.id)),
  );

  protected user() {
    this.navigation();
    return this.auth.session()?.user;
  }

  signOut(): void {
    this.auth.logout();
    this.router.navigate(['/auth/login']);
  }
}
