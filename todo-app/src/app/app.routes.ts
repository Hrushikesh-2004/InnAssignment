import { Routes } from '@angular/router';
import { HelpersList } from './helpers-list/helpers-list';
import { AppStepper } from './app-stepper/app-stepper';
import { EditHelper } from './edit-helper/edit-helper';

export const routes: Routes = [
  { path: '', component: HelpersList },
  { path: 'addHelper', component: AppStepper },
  { path: ':id', component: EditHelper }
];
