import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CarService, Car } from '../../services/car.service';
import { CustomerService } from '../../services/customer.service';
import { environment } from '../../../environment';

@Component({
  selector: 'app-car-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './car-list.component.html',
  styleUrls: ['./car-list.component.css']
})
export class CarListComponent implements OnInit {
  cars: Car[] = [];
  customerId?: number;
  loading = false;
  message = '';
  selectedDays: number | null = null;
  daysMap: { [carId: number]: number } = {};
  carImageBaseUrl = environment.api.car + '/cars/image/';

  constructor(private carService: CarService, private customerService: CustomerService) {}

  ngOnInit() {
    this.fetchAvailableCars();

    const username = localStorage.getItem('username');
    if (username) {
      this.customerService.getCustomerByUsername(username).subscribe({
        next: (data) => {
          if (data?.customerId) this.customerId = data.customerId;
        }
      });
    }
  }

  fetchAvailableCars() {
    this.loading = true;
    this.carService.getAvailableCars().subscribe({
      next: (data) => {
        this.cars = data;
        this.loading = false;
      },
      error: () => (this.loading = false)
    });
  }

  rentCar(carId: number) {
  const days = this.daysMap[carId];

  if (!this.customerId) {
    this.message = 'Please complete your customer profile first!';
    setTimeout(() => (this.message = ''), 2500);
    return;
  }

  if (!days || days < 1) {
    this.message = 'Please enter valid rental days!';
    setTimeout(() => (this.message = ''), 2500);
    return;
  }

  const rentReq = {
    customerId: this.customerId!,
    carId: carId,
    days: days   // ✅ FIXED — replaced Number(days)
  };

  this.carService.rentCar(rentReq).subscribe({
    next: () => {
      this.message = '✅ Car rented successfully!';
      this.fetchAvailableCars();
      setTimeout(() => (this.message = ''), 2500);
    },
    error: () => {
      this.message = '❌ Rental failed.';
      setTimeout(() => (this.message = ''), 2500);
    }
  });
}
}
