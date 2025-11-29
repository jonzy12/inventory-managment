import { Routes, Router } from '@angular/router';
import { LoginComponent } from './login/login';
import { UserListComponent } from './user-list/user-list';
import { UserFormComponent } from './user-form/user-form';
import { UserService } from './services/user';
import { map } from 'rxjs/operators';
import { inject } from '@angular/core';
import { Observable } from 'rxjs';

// ------------------------------------
// הגדרת Guards (הגנות) לניתוב
// ------------------------------------

// Guard: בדיקה האם המשתמש מחובר
const isLoggedInGuard = (): Observable<boolean> => {
  const userService = inject(UserService);
  const router = inject(Router);
  return userService.isLoggedIn().pipe(
    map(isLoggedIn => {
      if (!isLoggedIn) {
        router.navigate(['/login']);
        return false;
      }
      return true;
    })
  );
};

// Guard: בדיקה האם המשתמש הוא אדמין
const isAdminGuard = (): Observable<boolean> => {
  const userService = inject(UserService);
  const router = inject(Router);
  return userService.isUserAdmin().pipe(
    map(isAdmin => {
      if (!isAdmin) {
        alert('אין לך הרשאה לבצע פעולה זו!');
        router.navigate(['/users']); 
        return false;
      }
      return true;
    })
  );
};


// ------------------------------------
// הגדרת הנתיבים (Routes)
// ------------------------------------
export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  // דורש כניסה
  { path: 'users', component: UserListComponent, canActivate: [isLoggedInGuard] }, 
  // דורש כניסה + הרשאת אדמין להוספה
  { path: 'user-form', component: UserFormComponent, canActivate: [isLoggedInGuard, isAdminGuard] }, 
  // דורש כניסה + הרשאת אדמין לעריכה (עם פרמטר ID)
  { path: 'user-form/:id', component: UserFormComponent, canActivate: [isLoggedInGuard, isAdminGuard] }, 
  
  { path: '', redirectTo: '/users', pathMatch: 'full' },
  { path: '**', redirectTo: '/users' }
];