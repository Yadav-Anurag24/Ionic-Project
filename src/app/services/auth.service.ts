import { Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private KEY = 'fittrack_pro_auth_v1';
  public isAuthenticated = signal<boolean>(false);
  public user = signal<{ email?: string } | null>(null);

  constructor(private router: Router) {
    try {
      const raw = localStorage.getItem(this.KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        this.isAuthenticated.set(!!parsed?.email);
        this.user.set(parsed || null);
      }
    } catch (e) {
      // ignore
    }
  }

  login(email: string, password: string) {
    // Fake auth: accept any non-empty email/password
    if (email && password) {
      const payload = { email };
      localStorage.setItem(this.KEY, JSON.stringify(payload));
      this.user.set(payload);
      this.isAuthenticated.set(true);
      return true;
    }
    return false;
  }

  signup(email: string, password: string) {
    // Fake signup -> same as login
    return this.login(email, password);
  }

  logout() {
    localStorage.removeItem(this.KEY);
    this.isAuthenticated.set(false);
    this.user.set(null);
    this.router.navigate(['/login']);
  }
}
