import { Location } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Icon } from '../../shared/icon/icon';

@Component({
  imports: [RouterLink, Icon],
  standalone : true,
  selector: 'app-not-found',
  styleUrl: './not-found.scss',
  templateUrl: './not-found.html',
})
export class NotFound {
  private readonly location = inject(Location);
  private readonly router = inject(Router);

  goBack(): void {
    // a page opened directly (a bad link) has nothing to go back to
    if (history.length > 1) {
      this.location.back();
    } else {
      this.router.navigateByUrl('/');
    }
  }
}
