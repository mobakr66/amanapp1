import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {

  constructor() {}

  getStats(): Observable<{ users: number; sales: number; orders: number }> {
    // Simulated API response
    return of({
      users: 1245,
      sales: 23000,
      orders: 450
    });
  }
}
