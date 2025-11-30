import { Routes, Router } from '@angular/router';
import { LoginComponent } from './login/login';
import { UserListComponent } from './user-list/user-list';
import { UserFormComponent } from './user-form/user-form';
import { UserService } from './services/user';
import { map } from 'rxjs/operators';
import { inject } from '@angular/core';
import { Observable } from 'rxjs';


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



export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'users', component: UserListComponent, canActivate: [isLoggedInGuard] }, 
  { path: 'user-form', component: UserFormComponent, canActivate: [isLoggedInGuard, isAdminGuard] }, 
  { path: 'user-form/:id', component: UserFormComponent, canActivate: [isLoggedInGuard, isAdminGuard] }, 
  
  { path: '', redirectTo: '/users', pathMatch: 'full' },
  { path: '**', redirectTo: '/users' }
];