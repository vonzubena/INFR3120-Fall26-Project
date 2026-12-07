import { Component } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Auth } from '../../services/auth';

@Component({
  selector: 'app-register',
  imports: [RouterLink, FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {

  name: string = '';
  email: string = '';
  password: string = '';
  confirmPassword: string = '';

  constructor(private auth: Auth, private router: Router) {

  }

  register() {

    if (!this.name.trim() || !this.email ||
        this.password.length < 8) {
      alert('Please complete all fields correctly.');
      return;
    }

    if (this.password !== this.confirmPassword) {
      alert('Passwords do not match.');
      return;
    }

    // Register the user through the backend
    this.auth.register(this.name, this.email, this.password, this.confirmPassword).subscribe({
      next: () => {
        alert('Registration successful.');
        this.router.navigate(['/users/login']);
      },
      error: (err) => {
        alert(err.error?.message || 'Registration failed. Please try again.');
      }
    });

  }

}