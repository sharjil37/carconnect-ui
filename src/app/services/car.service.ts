import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environment';

export interface Car {
  carId?: number;
  carName: string;
  carCompany: string;
  carType: string;
  carVariant: string;
  costPerDay: number;
  image?: string;
}

export interface Rental {
  rentalId?: number;
  car?: Car;
  customerId?: number;
  rentStartDate?: string;
  rentEndDate?: string;
  totalCost?: number;
  status?: string;
}

export interface CarRentalRequest {
  customerId: number;
  carId: number;
  days: number;
}

@Injectable({
  providedIn: 'root'
})
export class CarService {
  // 🧩 Use microservice base URLs

  private baseUrl = environment.api.car
  // private rentalsUrl = 'http://localhost:8082/rentals';
  // private carsUrl = 'http://localhost:8082/cars';

  constructor(private http: HttpClient) {}

  /** ✅ Get available cars for renting (Customer view) */
  getAvailableCars(): Observable<Car[]> {
    return this.http.get<Car[]>(`${this.baseUrl}/rentals/available-cars`);
  }

  getAllCars(): Observable<Car[]> {
    return this.http.get<Car[]>(`${this.baseUrl}/cars/getAllCars`);
  }

  /** ✅ Rent a car */
  rentCar(request: CarRentalRequest): Observable<Rental> {
    return this.http.post<Rental>(`${this.baseUrl}/rentals/rent`, request);
  }

  /** ✅ Get all rentals for a specific customer */
  getRentalsByCustomer(customerId: number): Observable<Rental[]> {
    return this.http.get<Rental[]>(`${this.baseUrl}/rentals/customer/${customerId}`);
  }

  /** ✅ Return a rented car */
  returnCar(rentalId: number): Observable<Rental> {
    return this.http.post<Rental>(`${this.baseUrl}/rentals/return/${rentalId}`, {});
  }

  // 🔹 ADMIN-SIDE METHODS

  /** ✅ Get all rentals (admin view) */
  getAllRentals(): Observable<Rental[]> {
    return this.http.get<Rental[]>(`${this.baseUrl}/rentals/active`);
  }

  /** ✅ Add a new car to inventory */
  addCar(formData: FormData): Observable<Car> {
  return this.http.post<Car>(`${this.baseUrl}/cars/addCar`, formData);
}

  /** ✅ Delete a car from inventory */
  deleteCar(carId: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/cars/${carId}`);
  }
}
