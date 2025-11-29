import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms'; // ייבוא ReactiveFormsModule
import { UserService } from '../services/user';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common'; // נדרש ל-NGIF

@Component({
  selector: 'app-login',
  imports: [CommonModule, ReactiveFormsModule], // הוספת ReactiveFormsModule ו-CommonModule
  standalone: true, // הנחה שמדובר ברכיב Standalone
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})

export class LoginComponent {
  loginForm: FormGroup;
  errorMessage: string = '';

  constructor(private userService: UserService, private router: Router) {
    this.loginForm = new FormGroup({
      username: new FormControl('', Validators.required),
    });
  }

  onSubmit(): void {
    this.errorMessage = '';
    if (this.loginForm.valid) {
      const username = this.loginForm.value.username;
      const success = this.userService.login(username);

      if (success) {
        this.router.navigate(['/users']);
      } else {
        this.errorMessage = 'שם משתמש לא נמצא או לא פעיל. אנא נסה שוב.';
      }
    } else {
      this.errorMessage = 'יש למלא שם משתמש.';
    }
  }
}