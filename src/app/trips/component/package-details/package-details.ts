import { Component } from '@angular/core';
import {CommonModule} from '@angular/common';

@Component({
  selector: 'app-package-details',
  imports: [
    CommonModule
  ],
  templateUrl: './package-details.html',
  styleUrl: './package-details.css'
})
export class PackageDetails {
  activeTab: string = 'trip';

}
