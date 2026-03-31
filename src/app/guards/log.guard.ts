import { Injectable, inject } from '@angular/core';
import { CanActivate, Router } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class LogGuard implements CanActivate {
  private router = inject(Router);

  canActivate(): boolean {
    console.log('Guard triggered');
    return true;
  }
}