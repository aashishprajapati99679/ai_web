import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const guestGuard : CanActivateFn = () =>
    inject(AuthService).session() ? inject(Router).createUrlTree(['/dashboard']) : true;
