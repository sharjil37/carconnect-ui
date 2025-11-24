import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth'; // ✅ ensure correct path

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  // ✅ define loginData object to match HTML bindings
  loginData = {
    username: '',
    password: ''
  };

  loading = false;
  errorMessage = '';

  constructor(private authService: AuthService, private router: Router) {}

  ngOnInit(): void {
    // Redirect if user already logged in
    if (this.authService.getToken()) {
      this.router.navigate(['/customers']);
    }
  }

  onSubmit(): void {
    this.errorMessage = '';
    this.loading = true;

    const { username, password } = this.loginData;

    this.authService.login(username, password).subscribe({
      next: (token: string) => {
        this.loading = false;

        if (token) {
          this.authService.saveSession(token, username);
          console.log('✅ Token received:', token);

          setTimeout(() => {
            const tokenPayload = JSON.parse(atob(token.split('.')[1]));
            const role = tokenPayload.role;

            if (role === 'ADMIN') {
              this.router.navigate(['/admin/dashboard']);
            } else {
              this.router.navigate(['/customers']);
            }
          }, 50);
        } else {
          this.errorMessage = 'No token received from server.';
        }
      },
      error: (err) => {
        console.error('❌ Login failed:', err);
        this.loading = false;
        this.errorMessage =
          err.status === 401
            ? 'Invalid username or password.'
            : 'Login failed. Please try again.';
      }
    });
  }
}
