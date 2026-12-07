import { Service, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, tap } from 'rxjs';

@Service()
export class Auth {

  private apiUrl = 'https://jac-trades.onrender.com/users/api';
  private http = inject(HttpClient);

  // Keep track of the user's login status
  private loginStatus = new BehaviorSubject<boolean>(false);
  loggedIn$ = this.loginStatus.asObservable();

  // Register a new user
  register(name: string, email: string, password: string, confirmPassword: string) {
    return this.http.post(`${this.apiUrl}/register`, {
      name,
      email,
      password,
      confirmPassword
    }, { withCredentials: true });
  }

  // Log in the user
  login(email: string, password: string) {
    return this.http.post<{ loggedIn: boolean }>(`${this.apiUrl}/login`, {
      email,
      password
    }, { withCredentials: true }).pipe(
      tap(response => this.loginStatus.next(response.loggedIn))
    );
  }

  // Log out the user
  logout() {
    return this.http.post(`${this.apiUrl}/logout`, {}, {
      withCredentials: true
    }).pipe(
      tap(() => this.loginStatus.next(false))
    );
  }

  // Check if the user is logged in
  checkStatus() {
    return this.http.get<{ loggedIn: boolean }>(`${this.apiUrl}/status`, {
      withCredentials: true
    }).pipe(
      tap(response => this.loginStatus.next(response.loggedIn))
    );
  }

}