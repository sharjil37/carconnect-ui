import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CarService, Rental } from '../../services/car.service';
import { CustomerService } from '../../services/customer.service';

@Component({
  selector: 'app-my-rentals',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './my-rentals.component.html',
  styleUrls: ['./my-rentals.component.css']
})
export class MyRentalsComponent implements OnInit {
  rentals: Rental[] = [];
  customerId?: number;
  loading = false;
  message = '';

  // ✅ Popup state
  showPopup = false;
  selectedRental?: Rental;

  constructor(
    private carService: CarService,
    private customerService: CustomerService
  ) {}

  ngOnInit() {
    const username = localStorage.getItem('username');
    if (username) {
      this.customerService.getCustomerByUsername(username).subscribe({
        next: (data) => {
          if (data?.customerId) {
            this.customerId = data.customerId;
            this.loadRentals();
          }
        },
        error: () => {
          this.message = '❌ Unable to fetch customer info.';
        }
      });
    }
  }

  /** ✅ Fetch all rentals for logged-in customer */
  loadRentals() {
    if (!this.customerId) return;
    this.loading = true;
    this.carService.getRentalsByCustomer(this.customerId).subscribe({
      next: (data) => {
        this.rentals = data;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        this.message = '❌ Failed to load rentals.';
      }
    });
  }

  /** ✅ Open popup before returning */
  openReturnPopup(rental: Rental) {
    this.selectedRental = rental;
    this.showPopup = true;
  }

  /** ✅ Close popup */
  closePopup() {
    this.showPopup = false;
    this.selectedRental = undefined;
  }

  /** ✅ Confirm and return car */
  confirmReturn(): void {
  if (!this.selectedRental?.rentalId) return;

  this.carService.returnCar(this.selectedRental.rentalId).subscribe({
    next: () => {
      this.message = '✅ Car returned successfully!';
      this.closePopup();
      this.loadRentals();
      setTimeout(() => (this.message = ''), 3000);
    },
    error: () => {
      this.message = '❌ Failed to return car.';
      setTimeout(() => (this.message = ''), 3000);
    }
  });
}

}
