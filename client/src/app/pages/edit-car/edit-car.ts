import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { RouterLink, ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Car } from '../../services/car';

@Component({
  selector: 'app-edit-car',
  imports: [RouterLink, FormsModule],
  templateUrl: './edit-car.html',
  styleUrl: './edit-car.css',
})
export class EditCar implements OnInit {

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

  constructor(private route: ActivatedRoute, private carService: Car,
              private router: Router, private cdr: ChangeDetectorRef) {

    this.car._id = this.route.snapshot.paramMap.get('id') || '';

  }

  ngOnInit() {

    // Get the existing car details from MongoDB
    this.carService.getCar(this.car._id).subscribe({
      next: (car) => {
        this.car = car;
        this.cdr.markForCheck();
      },
      error: (err) => {
        alert(err.error?.message || 'Failed to load car details.');
        this.router.navigate(['/home']);
      }
    });

  }

  editCar() {

    // Update the car details in MongoDB
    this.carService.editCar(this.car._id, this.car).subscribe({
      next: () => {
        alert('Car updated successfully.');
        this.router.navigate(['/home']);
      },
      error: (err) => {
        alert(err.error?.message || 'Failed to update car.');
      }
    });

  }

}
