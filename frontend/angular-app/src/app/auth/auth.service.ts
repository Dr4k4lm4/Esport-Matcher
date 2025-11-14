import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})

export class AuthService {
  private backendUrl = environment.backendUrl;
  private tokenKey = 'access_token';
  private currentUserSubject = new BehaviorSubject<any>(null);
  currentUser$ = this.currentUserSubject.asObservable();


  constructor(private http: HttpClient) {
    const token = this.getToken();
    if (token) {
      this.getCurrentUser().subscribe({
        next: (user) => this.currentUserSubject.next(user),
        error: () => {
          alert('Session expired. Please log in again.');
          this.logout()
        }
      });
    }
  }

  register(user: { username: string; email: string; password: string }): Observable<any> {
    return this.http.post(`${this.backendUrl}/users/register`, user);
  }

  login(credentials: { username: string; password: string }): Observable<any> {
    return this.http.post(`${this.backendUrl}/users/login`, credentials).pipe(
      tap((res: any) => {
        this.saveToken(res.access_token);
        this.getCurrentUser().subscribe(); // récupère automatiquement le profil
      })
    );
  }

  saveToken(token: string) {
    localStorage.setItem(this.tokenKey, token);
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  logout() {
    localStorage.removeItem(this.tokenKey);
  }

  isLoggedIn(): boolean {
    const token = localStorage.getItem(this.tokenKey);
    return !!token;
  }

  getCurrentUser(): Observable<any> {
    return this.http.get(`${this.backendUrl}/users/me`, {
      headers: { Authorization: `Bearer ${this.getToken()}`}
    }).pipe(
      tap(user => this.currentUserSubject.next(user))
    );
  }
}
