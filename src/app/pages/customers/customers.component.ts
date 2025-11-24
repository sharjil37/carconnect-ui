import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CustomerService, Customer } from '../../services/customer.service';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-customers',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './customers.component.html',
  styleUrls: ['./customers.component.css']
})
export class CustomersComponent implements OnInit {
  username: string | null = null;
  customer: Customer | null = null;   // ✅ single-customer object
  newCustomer: Customer = { username: '', firstName: '', lastName: '', contactNum: '' };
  loading = false;
  errorMessage = '';
  successMessage = '';


  constructor(private customerService: CustomerService, private authService: AuthService) {}

  ngOnInit(): void {
    this.username = this.authService.getUsername();
    if (this.username) {
      this.fetchCustomer();
    } else {
      this.errorMessage = 'No username found. Please login again.';
    }
  }

  /** ✅ Fetch existing customer */
  fetchCustomer(): void {
    this.loading = true;
    this.customerService.getCustomerByUsername(this.username!).subscribe({
      next: (data) => {
        this.customer = data || null;
        this.loading = false;
      },
      error: (err) => {
        if (err.status === 204) {
          this.customer = null;
        } else {
          this.errorMessage = 'Failed to fetch customer';
        }
        this.loading = false;
      }
    });
  }

  /** ✅ Add new customer */
addCustomer(): void {
  if (!this.username) {
    this.errorMessage = 'Username not found. Please log in again.';
    return;
  }

  const payload = {
    username: this.username,
    firstName: this.newCustomer.firstName,
    lastName: this.newCustomer.lastName,
    contactNum: this.newCustomer.contactNum
  };

  this.customerService.addCustomer(payload).subscribe({
    next: (res) => {
      console.log('Customer added successfully:', res);

      // ✅ Show toast immediately
      this.successMessage = '🎉 Customer details saved successfully!';

      // ✅ Wait for 2 seconds before refreshing the customer info
      setTimeout(() => {
        this.fetchCustomer();
        this.successMessage = '';
      }, 2000);
    },
    error: (err) => {
      console.error('Failed to add customer:', err);
      this.errorMessage = 'Error adding customer.';
    }
  });
}

}
