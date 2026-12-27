import { Routes } from '@angular/router';
import { Clusters } from './clusters/clusters';
import { Dashboard } from './dashboard/dashboard';
import { Firewall } from './firewall/firewall';
import { Help } from './help/help';
import { Shell } from './layout/shell';
import { Login } from './login/login';
import { CDH_LINKS, HDP_LINKS, Platform, PlatformData } from './platform/platform';
import { Products } from './products/products';
import { SshKeys } from './sshkeys/sshkeys';

const hdp: PlatformData = {
  title: 'Hadoop Platform',
  badge: 'DEPRECATED',
  warning:
    "Remember to activate the VPN and modify your browser's proxy configuration before connecting to the services",
  links: HDP_LINKS,
};

const cdh: PlatformData = {
  title: 'Hadoop 3 Platform',
  badge: 'UPGRADED VERSION',
  warning: 'Remember to activate the VPN before connecting to the services',
  links: CDH_LINKS,
};

export const routes: Routes = [
  { path: 'login', component: Login },
  {
    path: '',
    component: Shell,
    children: [
      { path: 'dashboard', component: Dashboard },
      { path: 'hdp', component: Platform, data: hdp },
      { path: 'cdh', component: Platform, data: cdh },
      { path: 'products', component: Products },
      { path: 'clusters', component: Clusters },
      { path: 'sshkeys', component: SshKeys },
      { path: 'firewall', component: Firewall },
      { path: 'help', component: Help },
      // For any unmatched url, redirect to the Hadoop 3 page
      { path: '**', redirectTo: 'cdh' },
    ],
  },
];
