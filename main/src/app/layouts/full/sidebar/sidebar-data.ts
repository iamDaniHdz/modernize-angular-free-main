import { NavItem } from './nav-item/nav-item';

export const navItems: NavItem[] = [
  {
    navCap: 'Home',
  },
  {
    displayName: 'Dashboard',
    iconName: 'solar:atom-line-duotone',
    route: '/dashboard',
  },

  {
    navCap: 'Auth',
  },
  {
    displayName: 'Login',
    iconName: 'solar:login-2-linear',
    route: 'authentication',
    children: [
      {
        displayName: 'Boxed Login',
        iconName: 'tabler:point',
        route: '/authentication/login',
      }
    ]
  },
  {
    displayName: 'Register',
    iconName: 'solar:user-plus-linear',
    route: 'authentication',
    children: [
      {
        displayName: 'Boxed Register',
        iconName: 'tabler:point',
        route: '/authentication/register',
      }
    ]
  },
];
