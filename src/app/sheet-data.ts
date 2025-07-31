import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {map, Observable} from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SheetData {
  private csvUrl = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTkLbwZ5eZINHNiqVV83xfBW7uk5K-YpvlPOoqE44yMLwUKsQxzKq__ck_ybu47BQHRArAD9Ss2tAU7/pub?output=csv';

  constructor(private http: HttpClient) {}

  getDestinations(): Observable<string> {
    return this.http.get(this.csvUrl, { responseType: 'text' }).pipe(
      map((csv) => {
        const rows = csv.split('\n');
        return rows[1]?.trim();
      })
    );
  }

}
