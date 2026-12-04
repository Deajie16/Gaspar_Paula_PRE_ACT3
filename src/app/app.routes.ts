import { Routes } from '@angular/router';
import { Home } from './home/home';
import { DataBinding } from './data-binding/data-binding';
import { Directives } from './directives/directives';
import { NotFound } from './not-found/not-found';

export const routes: Routes = [
  { path: '', component: Home, title: 'Home | My Little World' },
  { path: 'data-binding', component: DataBinding, title: 'Data Binding | My Little World' },
  { path: 'directives', component: Directives, title: 'Directives | My Little World' },
  { path: '**', component: NotFound, title: 'Page Not Found | My Little World' }
];