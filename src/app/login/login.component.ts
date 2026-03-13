import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  // 👇 Remove this to avoid CSS loader error entirely
  // styleUrls: ['./login.component.css']
})
export class LoginComponent {
  constructor(private router: Router) {}

  redirectToSignIn(): void {
  window.location.href = 'http://localhost:8080/oauth2/authorization/google';
}

}
