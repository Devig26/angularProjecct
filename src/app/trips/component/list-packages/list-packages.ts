import {Component, OnInit} from '@angular/core';
import {CommonModule} from '@angular/common';
import {HttpClient} from '@angular/common/http';
import {ActivatedRoute, RouterLink} from '@angular/router';

@Component({
  selector: 'app-list-packages',
  imports: [CommonModule, RouterLink],
  templateUrl: './list-packages.html',
  styleUrl: './list-packages.css'
})
export class ListPackages implements OnInit {
  packagesList: any[] = [];
  destinationTitle: string | null = '';
  loading: boolean = true;

  constructor(private http: HttpClient, private route: ActivatedRoute) {
  }

  ngOnInit() {
    this.destinationTitle = this.route.snapshot.queryParamMap.get('destination');
    this.http.get<any[]>('https://opensheet.vercel.app/16dJ_-L3K9qGUHHsyaeCxpHVfWCxpKLJQ1EnoxKNiTKE/Sheet2')
      .subscribe(data => {
        this.packagesList = data.filter(
          (pkg) => pkg.Destination.trim() === this.destinationTitle
        );
        this.loading = false;
      });
  }
}
