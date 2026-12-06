import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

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

  listCar() {

  }

}
