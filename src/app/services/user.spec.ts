import { Injectable } from '@angular/core';
import { User } from '../models/user.model'; // ייבוא המודל שיצרת
import { BehaviorSubject, Observable } from 'rxjs';

// הגדרת מפתחות קבועים ל-Local Storage
const USERS_STORAGE_KEY = 'users_list';
const LOGGED_IN_USER_KEY = 'logged_in_user';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  // BehaviorSubject לניהול סטטוס ה-Login - מנגנון Subscriber-Publisher
  private loggedInUserSubject = new BehaviorSubject<User | null>(this.getLoggedInUserFromStorage());
  public loggedInUser$ = this.loggedInUserSubject.asObservable(); // ה-Observable שאליו רכיבים יירשמו

  constructor() {
    // אתחול רשימת המשתמשים ב-Local Storage עם משתמש אדמין ראשוני
    if (!localStorage.getItem(USERS_STORAGE_KEY)) {
      this.initDefaultUsers();
    }
  }

  // --- לוגיקת אתחול וגישה ל-Local Storage ---

  private initDefaultUsers(): void {
    // משתמש אדמין ראשוני שניתן להשתמש בו ל-Login
    const defaultUser: User = {
      id: 'admin-1',
      username: 'admin',
      email: 'admin@app.com',
      role: 'Admin',
      isActive: true
    };
    this.saveUsersToStorage([defaultUser]);
  }

  private getUsersFromStorage(): User[] {
    const usersJson = localStorage.getItem(USERS_STORAGE_KEY);
    // הפיכת JSON לאובייקט
    return usersJson ? JSON.parse(usersJson) : []; 
  }

  private saveUsersToStorage(users: User[]): void {
    // הפיכת אובייקט ל-JSON ושמירה ב-Local Storage
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
  }

  private getLoggedInUserFromStorage(): User | null {
    const userJson = localStorage.getItem(LOGGED_IN_USER_KEY);
    return userJson ? JSON.parse(userJson) : null;
  }
  
  // עדכון סטטוס המשתמש המחובר ושליחת הודעה לכל המנויים
  private saveLoggedInUserToStorage(user: User | null): void {
    if (user) {
      localStorage.setItem(LOGGED_IN_USER_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(LOGGED_IN_USER_KEY);
    }
    this.loggedInUserSubject.next(user); 
  }

  // --- שיטות אימות (Auth) ---

  public login(username: string): boolean {
    const users = this.getUsersFromStorage();
    const user = users.find(u => u.username === username && u.isActive);

    if (user) {
      this.saveLoggedInUserToStorage(user);
      return true;
    }
    return false;
  }

  public logout(): void {
    this.saveLoggedInUserToStorage(null);
  }

  public isLoggedIn(): Observable<boolean> {
    // מנגנון ה-Observable לדעת האם מחובר (משמש ב-app.component.ts)
    return this.loggedInUser$.pipe(
      (obs) => new Observable<boolean>(subscriber => {
        obs.subscribe(user => subscriber.next(!!user));
      })
    );
  }
  
  public isUserAdmin(): Observable<boolean> {
    // מנגנון ה-Observable לבדיקת הרשאת אדמין (משמש ב-Guards וב-UserListComponent)
    return this.loggedInUser$.pipe(
      (obs) => new Observable<boolean>(subscriber => {
        obs.subscribe(user => subscriber.next(user?.role === 'Admin'));
      })
    );
  }

}