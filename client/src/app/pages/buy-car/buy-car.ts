import { Component } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Car } from '../../services/car';

@Component({
  selector: 'app-buy-car',
  imports: [RouterLink, FormsModule],
  templateUrl: './buy-car.html',
  styleUrl: './buy-car.css',
})
export class BuyCar {

  car: string = '';
  name: string = '';
  email: string = '';
  phone: string = '';
  message: string = '';

  constructor(private carService: Car, private router: Router) {

  }

  buyCar() {

    // Submit the buyer inquiry to the backend
    this.carService.buyCar({
      car: this.car,
      name: this.name,
      email: this.email,
      phone: this.phone,
      message: this.message
    }).subscribe({
      next: () => {
        alert('Inquiry submitted successfully.');
        this.router.navigate(['/home']);
      },
      error: (err) => {
        alert(err.error?.message || 'Failed to submit inquiry.');
      }
    });

  }

}
