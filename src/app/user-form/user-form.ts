import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms'; // ייבוא ReactiveFormsModule
import { UserService } from '../services/user';
import { ActivatedRoute, Router, RouterModule } from '@angular/router'; // ייבוא RouterModule
import { User } from '../models/user.model';
import { CommonModule } from '@angular/common'; // נדרש ל-NGIF

@Component({
  selector: 'app-user-form',
  imports: [CommonModule, ReactiveFormsModule, RouterModule], // הוספת הייבוא החסר!
  standalone: true, // הנחה שמדובר ברכיב Standalone
  templateUrl: './user-form.html',
  styleUrls: ['./user-form.css']
})

export class UserFormComponent implements OnInit {
  userForm!: FormGroup;
  isEditMode: boolean = false;
  userId: string | null = null;
  pageTitle: string = 'הוספת משתמש חדש';

  constructor(
    private userService: UserService,
    private router: Router,
    private route: ActivatedRoute // קבלת פרמטר ID
  ) { }

  ngOnInit(): void {
    this.userForm = new FormGroup({
      username: new FormControl('', Validators.required),
      email: new FormControl('', [Validators.required, Validators.email]),
      role: new FormControl('User', Validators.required),
      isActive: new FormControl(true, Validators.required),
    });

    // בדיקה אם נשלח ID ב-URL (מצב עריכה)
    this.route.paramMap.subscribe(params => {
      this.userId = params.get('id');
      if (this.userId) {
        this.isEditMode = true;
        this.pageTitle = 'עריכת משתמש קיים';
        this.loadUser(this.userId);
      }
    });
  }

  loadUser(id: string): void {
    const user = this.userService.getUserById(id);
    if (user) {
      // טעינת הערכים לטופס
      this.userForm.patchValue({
        username: user.username,
        email: user.email,
        role: user.role,
        isActive: user.isActive,
      });
    } else {
      alert('משתמש לא נמצא!');
      this.router.navigate(['/users']);
    }
  }

  onSubmit(): void {
    if (this.userForm.valid) {
      const formValue = this.userForm.value;
      
      const userToSave: User = {
        id: this.userId || '', 
        username: formValue.username,
        email: formValue.email,
        role: formValue.role,
        isActive: formValue.isActive,
      };

      this.userService.saveUser(userToSave);
      this.router.navigate(['/users']);
    } else {
      alert('אנא מלא את כל השדות החובה בצורה תקינה.');
    }
  }
}