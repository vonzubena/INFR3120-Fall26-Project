import { Service, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Service()
export class Car {

  private apiUrl = 'https://jac-trades.onrender.com/api';
  private http = inject(HttpClient);

  // Get all cars from MongoDB
  getCars() {
    return this.http.get<any[]>(`${this.apiUrl}/cars`);
  }

  // Save a new car to MongoDB
  listCar(car: any) {
    return this.http.post(`${this.apiUrl}/list_car`, car, {
      withCredentials: true
    });
  }

  // Submit a buyer inquiry
  buyCar(buyer: any) {
    return this.http.post(`${this.apiUrl}/buy_car`, buyer, {
      withCredentials: true
    });
  }

  // Get the current details of a car
  getCar(id: string) {
    return this.http.get<any>(`${this.apiUrl}/edit_car/${id}`, {
      withCredentials: true
    });
  }

  // Save changes to a car
  editCar(id: string, car: any) {
    return this.http.post(`${this.apiUrl}/edit_car/${id}`, car, {
      withCredentials: true
    });
  }

  // Delete a car from MongoDB
  deleteCar(id: string) {
    return this.http.post(`${this.apiUrl}/delete_car/${id}`, {}, {
      withCredentials: true
    });
  }

}