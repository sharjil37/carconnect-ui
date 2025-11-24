import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { CarService, Rental } from '../../../services/car.service';
import { environment } from '../../../../environment';

@Component({
  selector: 'app-active-rentals',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './active-rentals.component.html',
  styleUrls: ['./active-rentals.component.css']
})
export class ActiveRentalsComponent implements OnInit {
  rentals: Rental[] = [];
  loading = false;
  customerFilter?: number;
  carImageBaseUrl = environment.api.car + '/cars/image/';

  constructor(
    private carService: CarService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    // ✅ Listen to query params
    this.route.queryParams.subscribe((params) => {
      this.customerFilter = params['customer'] ? Number(params['customer']) : undefined;
      this.loadRentals();
    });
  }

  loadRentals(): void {
    this.loading = true;
    this.carService.getAllRentals().subscribe({
      next: (data) => {
        // ✅ If a customer is specified, filter
        this.rentals = this.customerFilter
          ? data.filter((r) => r.customerId === this.customerFilter)
          : data;
        this.loading = false;
      },
      error: () => (this.loading = false)
    });
  }
}
