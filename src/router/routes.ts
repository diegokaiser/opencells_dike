import { RouteDefinition } from '@open-cells/core/types';

export const routes: RouteDefinition[] = [
  {
    path: '/',
    name: 'dashboard',
    component: 'home-page',
    action: async () => {
      await import('../pages/home/home-page.js');
    },
  },
  {
    path: '/clients',
    name: 'clients',
    component: 'clients-page',
    action: async () => {
      await import('../pages/second/second-page.js');
    },
  }
];
