import { Component } from '@angular/core';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-edit-car',
  imports: [RouterLink, FormsModule],
  templateUrl: './edit-car.html',
  styleUrl: './edit-car.css',
})
export class EditCar {

  title: string = 'Edit Car';

  car = {
    _id: '',
    make: '',
    model: '',
    year: null as number | null,
    mileage: null as number | null,
    price: null as number | null,
    condition: '',
    location: ''
  };

  constructor(private route: ActivatedRoute) {

    this.car._id = this.route.snapshot.paramMap.get('id') || '';

  }

  editCar() {

  }

}
