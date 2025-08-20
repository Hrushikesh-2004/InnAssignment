import { Routes } from '@angular/router';
import { HelpersList } from './helpers-list/helpers-list';
import { AppStepper } from './app-stepper/app-stepper';
import { EditHelper } from './edit-helper/edit-helper';
import { ObjectIdGuard } from './guards/object-id-guard';
import { NotFoundComponent } from './not-found-component/not-found-component';

export const routes: Routes = [
  { path: '', component: HelpersList },
  { path: 'addHelper', component: AppStepper },
  {path: 'not-found', component: NotFoundComponent},
  { path: ':id', component: EditHelper, canActivate: [ObjectIdGuard] },
  { path: '**', redirectTo: 'not-found' }
];
