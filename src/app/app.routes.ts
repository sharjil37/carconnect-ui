import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { LayoutComponent } from './layout/layout.component';
import { CustomersComponent } from './pages/customers/customers.component';
import { CarListComponent } from './pages/cars/car-list.component';
import { MyRentalsComponent } from './pages/rentals/my-rentals.component';
import { authGuard } from './guards/auth.guard';

// 🧩 Admin Components
import { AdminDashboardComponent } from './pages/admin/admin-dashboard/admin-dashboard.component';
import { ManageCarsComponent } from './pages/admin/manage-cars/manage-cars.component';
import { ActiveRentalsComponent } from './pages/admin/active-rentals/active-rentals.component';
import { CustomerListComponent } from './pages/admin/customer-list/customer-list.component';
import { AdminLayoutComponent } from './admin-layout/admin-layout.component';

export const routes: Routes = [
  // 🔹 Public route (no layout)
  { path: 'login', component: LoginComponent },

  // 🔹 Customer Layout
  {
    path: '',
    component: LayoutComponent,
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'customers', pathMatch: 'full' },
      { path: 'customers', component: CustomersComponent },
      { path: 'cars', component: CarListComponent },
      { path: 'rentals', component: MyRentalsComponent }
    ]
  },

  // 🔹 Admin Routes
  {
    path: 'admin',
    component: AdminLayoutComponent,
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: AdminDashboardComponent },
      { path: 'cars', component: ManageCarsComponent },
      { path: 'rentals', component: ActiveRentalsComponent },
      { path: 'customers', component: CustomerListComponent }
    ]
  },

  // 🔹 Fallback
  { path: '**', redirectTo: 'customers' }
];
