import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Auth } from '../../services/auth';
import { Car } from '../../services/car';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {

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

  constructor(private auth: Auth, private car: Car, private cdr: ChangeDetectorRef) {

  }

  ngOnInit() {

    // Check login status
    this.auth.checkStatus().subscribe({
      next: (response) => {
        this.loggedIn = response.loggedIn;
        this.cdr.markForCheck();
      },
      error: (err) => console.log(err)
    });

    // Load car listings
    this.getCars();

  }

  // Get all cars from MongoDB
  getCars() {
    this.car.getCars().subscribe({
      next: (listings) => {
        this.listings = listings;
        this.cdr.markForCheck();
      },
      error: (err) => console.log(err)
    });
  }

  // Delete car
  deleteCar(id: string) {
    if (confirm('Delete this car?')) {
      this.car.deleteCar(id).subscribe({
        next: () => {
          this.getCars();
        },
        error: (err) => console.log(err)
      });
    }
  }

}