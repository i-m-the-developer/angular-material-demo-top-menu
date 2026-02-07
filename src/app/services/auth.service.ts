import { Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly currentUserSignal = signal<any>(null);
  private readonly isLoggedInSignal = signal<boolean>(false);

  constructor(private router: Router) {
    // Check if user is already logged in (from localStorage)
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      this.currentUserSignal.set(JSON.parse(storedUser));
      this.isLoggedInSignal.set(true);
    }
  }

  // Login method
  login(username: string, password: string): Observable<boolean> {
    // For demo purposes, accept any non-empty credentials
    // In a real app, you'd validate against a backend
    if (username && password) {
      const user = {
        id: 1,
        username: username,
        name: username.charAt(0).toUpperCase() + username.slice(1),
        role: 'user'
      };
      
      this.currentUserSignal.set(user);
      this.isLoggedInSignal.set(true);
      localStorage.setItem('currentUser', JSON.stringify(user));
      
      return of(true);
    }
    
    return of(false);
  }

  // Logout method
  logout(): void {
    this.currentUserSignal.set(null);
    this.isLoggedInSignal.set(false);
    localStorage.removeItem('currentUser');
    this.router.navigate(['/login']);
  }

  // Getters
  get currentUser() {
    return this.currentUserSignal.asReadonly();
  }

  get isLoggedIn() {
    return this.isLoggedInSignal.asReadonly();
  }

  // Check if user is logged in
  checkAuthStatus(): boolean {
    return this.isLoggedInSignal();
  }
}
