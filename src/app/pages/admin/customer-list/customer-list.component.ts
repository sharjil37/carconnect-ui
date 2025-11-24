import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { CustomerService } from '../../../services/customer.service';

@Component({
  selector: 'app-customer-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './customer-list.component.html',
  styleUrls: ['./customer-list.component.css']
})
export class CustomerListComponent implements OnInit {
  customers: any[] = [];
  loading = false;

  constructor(
    private customerService: CustomerService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.fetchCustomers();
  }

  fetchCustomers(): void {
    this.loading = true;
    this.customerService.getAllCustomers().subscribe({
      next: (data) => {
        this.customers = data;
        this.loading = false;
      },
      error: () => (this.loading = false)
    });
  }

  /** ✅ Route to Active Rentals filtered by customer ID */
  viewRentals(customerId: number) {
    this.router.navigate(['/admin/rentals'], { queryParams: { customer: customerId } });
  }

  /** 🗑 Placeholder for delete */
  deleteCustomer(customerId: number) {
    if (confirm('Are you sure you want to delete this customer?')) {
      alert(`Deleted customer ${customerId}`);
      // Later: customerService.deleteCustomer(customerId).subscribe(...)
    }
  }
}
