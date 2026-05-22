import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Chef } from '../models/chef';

@Injectable({
  providedIn: 'root'
})
export class ChefService {

  private apiUrl =
    'https://p161-7ddfd-default-rtdb.europe-west1.firebasedatabase.app';

  constructor(private http: HttpClient) {}

  getChefs(): Observable<Chef[]> {
    return this.http.get<any>(`${this.apiUrl}/chefs.json`)
      .pipe(
        map(data => {
          return Object.keys(data).map(key => ({
            id: key,
            ...data[key]
          }));
        })
      );
  }

  rentChef(chefId: string) {
    const rentalData = {
      chefId,
      userId: 101,
      date: new Date().toISOString()
    };

    return this.http.post(
      `${this.apiUrl}/rentals.json`,
      rentalData
    );
  }
}