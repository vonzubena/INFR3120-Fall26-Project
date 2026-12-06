import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

  // Login status
  loggedIn: boolean = false;

  // Car listings
  listings: {
    _id: string;
    year: number;
    make: string;
    model: string;
    price: number;
    mileage: number;
    location: string;
    condition: string;
  }[] = [];

  // Delete car
  deleteCar(id: string) {
    if (confirm('Delete this car?')) {
      console.log('Delete car:', id);
    }
  }

}
