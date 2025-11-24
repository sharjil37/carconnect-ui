import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CarService, Car } from '../../../services/car.service';
import { environment } from '../../../../environment';

@Component({
  selector: 'app-manage-cars',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './manage-cars.component.html',
  styleUrls: ['./manage-cars.component.css']
})
export class ManageCarsComponent implements OnInit {
  cars: Car[] = [];
  newCar: Partial<Car> = {};
  selectedFile?: File;
  previewUrl?: string;
  loading = false;
  message = '';
  selectedTab: 'add' | 'list' = 'add'; // 👈 new tab control
  carImageBaseUrl = environment.api.car + '/cars/image/';

  constructor(private carService: CarService) {}

  ngOnInit(): void {
    this.loadCars();
  }

  switchTab(tab: 'add' | 'list'): void {
    this.selectedTab = tab;
  }

  /** Fetch cars */
  loadCars(): void {
    this.loading = true;
    this.carService.getAllCars().subscribe({
      next: (data) => {
        this.cars = data;
        this.loading = false;
      },
      error: () => (this.loading = false)
    });
  }

  /** File selection handler */
  onFileSelected(event: any): void {
    const file = event.target.files[0];
    if (file) {
      this.selectedFile = file;
      const reader = new FileReader();
      reader.onload = (e: any) => (this.previewUrl = e.target.result);
      reader.readAsDataURL(file);
    }
  }

  /** Add new car */
  addCar(): void {
    if (!this.newCar.carName || !this.newCar.carCompany) {
      this.message = '⚠️ Please fill all mandatory fields';
      return;
    }

    const formData = new FormData();
    const carData = {
      carName: this.newCar.carName,
      carCompany: this.newCar.carCompany,
      carType: this.newCar.carType,
      carVariant: this.newCar.carVariant,
      costPerDay: this.newCar.costPerDay
    };

    formData.append('car', new Blob([JSON.stringify(carData)], { type: 'application/json' }));
    if (this.selectedFile) formData.append('image', this.selectedFile);

    this.loading = true;
    this.carService.addCar(formData).subscribe({
      next: () => {
        this.message = '✅ Car added successfully!';
        this.newCar = {};
        this.selectedFile = undefined;
        this.previewUrl = undefined;
        this.loadCars();
        this.loading = false;
        this.switchTab('list'); // 👈 auto-switch to list after adding
      },
      error: () => {
        this.message = '❌ Failed to add car.';
        this.loading = false;
      }
    });
  }

  /** Delete car */
  deleteCar(carId: number): void {
    if (!confirm('Are you sure you want to delete this car?')) return;

    this.carService.deleteCar(carId).subscribe({
      next: () => this.loadCars()
    });
  }
}
