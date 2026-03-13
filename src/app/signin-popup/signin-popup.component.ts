import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-signin-popup',
  templateUrl: './signin-popup.component.html'
})
export class SigninPopupComponent implements OnInit {

  constructor(private authService: AuthService, private router: Router) {}

  ngOnInit(): void {
    this.authService.getUserInfo().subscribe({
      next: (user) => {
        console.log('Logged in user:', user);
        localStorage.setItem('userEmail', user.email); // optional
        this.router.navigate(['/homepage']);
      },
      error: (err) => {
        console.error('User info fetch failed', err);
        // Optionally redirect to login page
      }
    });
  }
}
