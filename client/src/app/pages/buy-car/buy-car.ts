import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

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

  buyCar() {

  }

}
