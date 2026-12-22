import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../auth/services/auth.service';

/** Placeholder landing page after login. */
@Component({
  selector: 'app-dashboard',
  template: `
    <h1>Welcome, {{ user?.firstName }}</h1>
    <button type="button" (click)="signOut()">Sign Out</button>
  `,
})
export class Dashboard {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  protected readonly user = this.auth.session()?.user;

  signOut(): void {
    this.auth.logout().subscribe(() => this.router.navigate(['/auth/login']));
  }
}
