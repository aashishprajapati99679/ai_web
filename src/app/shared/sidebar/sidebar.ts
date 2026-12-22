import { Component } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { JOB_ROLES } from '../../core/job-roles';
import { Icon, IconName } from '../icon/icon';

interface Item {
  label: string;
  icon: IconName;
  link?: string;
  menu?: { label: string; link: string; role?: string }[];
}

@Component({
  imports: [NgTemplateOutlet, RouterLink, RouterLinkActive, Icon],
  selector: 'app-sidebar',
  styleUrl: './sidebar.scss',
  templateUrl: './sidebar.html',
})
export class Sidebar {
  protected readonly items: Item[] = [
    { label: 'Home', icon: 'home', link: '/' },
    { label: 'Roles', icon: 'briefcase', menu: JOB_ROLES.map((role) => ({ label: role, link: '/auth/register', role })) },
    { label: 'Dashboard', icon: 'grid', link: '/dashboard' },
    { label: 'Register', icon: 'user', link: '/auth/register' },
    {
      label: 'Admin',
      icon: 'briefcase',
      menu: [
        { label: 'Users', link: '/system-admin/user-management' },
        { label: 'Roles & Permissions', link: '/system-admin/role-permission' },
        { label: 'Audit Logs', link: '/system-admin/audit-log' },
        { label: 'Settings', link: '/system-admin/setting' },
      ],
    },
  ];

  protected readonly more: Item = {
    label: 'More',
    icon: 'menu',
    menu: [
      { label: 'Sign in', link: '/auth/login' },
      { label: 'Forgot password', link: '/auth/forgot-password' },
    ],
  };

  /** A menu stays open while it has focus, so drop focus once a link is chosen. */
  close(): void {
    (document.activeElement as HTMLElement | null)?.blur();
  }
}
