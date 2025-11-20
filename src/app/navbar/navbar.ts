import { Component, signal } from '@angular/core';

type NavLink = { label: string; path: string };
type DropdownLink = { label: string; items: NavLink[] };
type NavAction = { label: string; path: string; variant: 'primary' | 'outline' };

@Component({
  selector: 'app-navbar',
  standalone: true,
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.css'],
})
export class Navbar {
  readonly navLinks = signal<NavLink[]>([
    { label: 'Pricing', path: '/pricing' },
    { label: 'For Accountants', path: '/accountants' },
  ]);

  readonly dropdownLinks = signal<DropdownLink[]>([
    {
      label: 'Products',
      items: [
        { label: 'Payments', path: '/products/payments' },
        { label: 'Collections', path: '/products/collections' },
      ],
    },
    {
      label: 'Company',
      items: [
        { label: 'Team', path: '/company/team' },
        { label: 'Careers', path: '/company/careers' },
        { label: 'About', path: '/company/about' },
      ],
    },
  ]);

  readonly actions = signal<NavAction[]>([
    { label: 'Log in', path: '/login', variant: 'outline' },
    { label: 'Get started', path: '/get-started', variant: 'primary' },
  ]);
}
