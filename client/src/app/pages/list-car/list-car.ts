import { Component } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Car } from '../../services/car';

@Component({
  selector: 'app-list-car',
  imports: [RouterLink, FormsModule],
  templateUrl: './list-car.html',
  styleUrl: './list-car.css',
})
export class ListCar { 

  title: string = 'Sell Your Car';

  make: string = '';
  model: string = '';
  year: number | null = null;
  mileage: number | null = null;
  price: number | null = null;
  condition: string = 'Excellent';
  location: string = '';

  constructor(private car: Car, private router: Router) {

  }

  listCar() {

    // Save the car details to MongoDB
    this.car.listCar({
      make: this.make,
      model: this.model,
      year: this.year,
      mileage: this.mileage,
      price: this.price,
      condition: this.condition,
      location: this.location
    }).subscribe({
      next: () => {
        alert('Car listed successfully.');
        this.router.navigate(['/home']);
      },
      error: (err) => {
        alert(err.error?.message || 'Failed to list car.');
      }
    });

  }

}
