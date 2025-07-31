import { Routes } from '@angular/router';
import {Home} from './trips/component/home/home';
import {ListPackages} from './trips/component/list-packages/list-packages';
import {PackageDetails} from './trips/component/package-details/package-details';

export const routes: Routes = [
  {path: '', component: Home},
  {path: 'destination-details', component: ListPackages},
  {path: 'package-details', component: PackageDetails}
];
