import { Component } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Auth } from '../../services/auth';

@Component({
  selector: 'app-login',
  imports: [RouterLink, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  email: string = '';
  password: string = '';

  constructor(private auth: Auth, private router: Router) {

  }

  login() {

    if (!this.email || !this.password) {
      alert('Please complete all fields.');
      return;
    }

    // Log in the user through the backend
    this.auth.login(this.email, this.password).subscribe({
      next: () => {
        this.router.navigate(['/home']);
      },
      error: (err) => {
        alert(err.error?.message || 'Login failed. Please try again.');
      }
    });

  }

}
