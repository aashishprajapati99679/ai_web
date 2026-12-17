import { Component, computed, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { JOB_ROLES } from '../../core/job-roles';
import { Icon, IconName } from '../../shared/icon/icon';

@Component({
  imports: [RouterLink, Icon],
  selector: 'app-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export class Home {
  private readonly router = inject(Router);

  protected readonly suggestions = ['Angular Developer', 'Node.js Developer', 'Python Developer', 'DevOps Engineer'];
  protected readonly cards: { title: string; role: string; icon: IconName; color: string }[] = [
    { title: 'Frontend', role: 'Frontend Developer', icon: 'code', color: '#f25c45' },
    { title: 'Backend', role: 'Backend Developer', icon: 'server', color: '#47b0bd' },
    { title: 'Full Stack', role: 'Full Stack Developer', icon: 'layers', color: '#8dbb3c' },
    { title: 'Mobile', role: 'Mobile App Developer', icon: 'phone', color: '#d9a53f' },
    { title: 'AI / ML', role: 'AI/ML Developer', icon: 'spark', color: '#a35bd8' },
  ];

  protected readonly query = signal('');
  protected readonly matches = computed(() => {
    const text = this.query().trim().toLowerCase();
    return text ? JOB_ROLES.filter((role) => role.toLowerCase().includes(text)) : [];
  });

  apply(role: string | undefined): void {
    if (role) this.router.navigate(['/auth/register'], { queryParams: { role } });
  }

  search(event: Event): void {
    event.preventDefault();
    this.apply(this.matches()[0]);
  }
}
