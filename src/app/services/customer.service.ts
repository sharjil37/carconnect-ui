import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environment';

export interface Customer {
  customerId?: number;
  authUserId?: number;
  username?: string;
  firstName: string;
  lastName: string;
  contactNum: string;
  memberSince?: string;        // 🆕 new
  registeredEmail?: string;    // 🆕 new
}



@Injectable({
  providedIn: 'root'
})
export class CustomerService {
  private baseUrl = environment.api.customer;

  constructor(private http: HttpClient) {}

  /** ✅ Fetch all customers */
  getAllCustomers(): Observable<Customer[]> {
    return this.http.get<Customer[]>(`${this.baseUrl}/getAllCustomers`);
  }

  /** ✅ Fetch single customer by ID */
  getCustomerById(id: number): Observable<Customer> {
    return this.http.get<Customer>(`${this.baseUrl}/getCustomerById/${id}`);
  }

  getCustomerByUsername(username: string): Observable<Customer | null> {
    return this.http.get<Customer>(`${this.baseUrl}/getCustomerByUsername/${username}`);
  }

  /** ✅ Add new customer */
  addCustomer(customer: Customer): Observable<Customer> {
    return this.http.post<Customer>(`${this.baseUrl}/addCustomer`, customer);
  }
}
