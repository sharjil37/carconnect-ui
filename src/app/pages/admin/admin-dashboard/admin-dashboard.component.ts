import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { environment } from '../../../../environment'

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.css']
})


export class AdminDashboardComponent implements OnInit {
  stats = {
    totalCars: 0,
    totalCustomers: 0,
    totalRentals: 0,
    activeRentals: 0
  };

  private baseUrl = environment.api.car;

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadStats();
  }

  loadStats() {
    this.http.get<any>(`${this.baseUrl}/admin/stats`).subscribe({
      next: (data) => {
        // ✅ Explicitly assign all four values
        this.stats.totalCars = data.totalCars || 0;
        this.stats.totalCustomers = data.totalCustomers || 0;
        this.stats.totalRentals = data.totalRentals || 0;
        this.stats.activeRentals = data.activeRentals || 0;
      },
      error: (err) => console.error('Error fetching stats:', err)
    });
  }
}
