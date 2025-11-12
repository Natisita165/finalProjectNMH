import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private logged$ = new BehaviorSubject<boolean>(false);

  login(username: string, password: string): Observable<boolean> {
    const ok = username === 'admin' && password === '1234';
    this.logged$.next(ok);
    return of(ok);
  }

  logout() {
    this.logged$.next(false);
  }

  isLoggedIn(): Observable<boolean> {
    return this.logged$.asObservable();
  }

  isLoggedInSnapshot(): boolean {
    return this.logged$.getValue();
  }
}