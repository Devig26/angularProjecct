import {Component, OnInit} from '@angular/core';
import {response} from 'express';
import {CommonModule} from '@angular/common';
import {RouterLink} from '@angular/router';
import {HttpClient} from '@angular/common/http';

@Component({
  selector: 'app-home',
  imports: [
    CommonModule,
    RouterLink
  ],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit {
  packages: any[] =[];

  constructor(private http: HttpClient) {
  }
  ngOnInit() {

    this.http.get<any[]>('https://opensheet.vercel.app/16dJ_-L3K9qGUHHsyaeCxpHVfWCxpKLJQ1EnoxKNiTKE/Sheet1')
      .subscribe(data => {
        this.packages = data;
      })

  }

}
