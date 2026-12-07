import { Component } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { Auth } from '../../services/auth';

@Component({
  selector: 'app-product',
  imports: [RouterLink],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {

  constructor(private router: Router, private auth: Auth) {

  }

  // Check login status before selling a car
  sellCar() {

    this.auth.checkStatus().subscribe({
      next: (response) => {
        if (response.loggedIn) {
          this.router.navigate(['/list_car']);
        } else {
          this.router.navigate(['/users/login']);
        }
      },
      error: (err) => {
        console.log(err);
        alert('Unable to check login status.');
      }
    });

  }

}