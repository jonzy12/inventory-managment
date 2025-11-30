import { Injectable } from '@angular/core';
import { User } from '../models/user.model';
import { BehaviorSubject, Observable, of } from 'rxjs';

const USERS_STORAGE_KEY = 'users_list';
const LOGGED_IN_USER_KEY = 'logged_in_user';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private loggedInUserSubject = new BehaviorSubject<User | null>(this.getLoggedInUserFromStorage());
  public loggedInUser$: Observable<User | null> = this.loggedInUserSubject.asObservable();

  constructor() {
    if (!localStorage.getItem(USERS_STORAGE_KEY)) {
      this.initDefaultUsers();
    }
  }


  private initDefaultUsers(): void {
    const defaultUser: User = {
      id: 'admin-1',
      username: 'admin',
      email: 'admin@app.com',
      role: 'Admin',
      isActive: true
    };
    this.saveUsersToStorage([defaultUser]);
  }
   public getFilteredUsers(loggedInUser: User | null): User[] {
    const allUsers = this.getUsersFromStorage();

    if (!loggedInUser) {
        return []; // אם לא מחובר, לא מציג כלום
    }

    // Admin רואה את כולם
    if (loggedInUser.role === 'Admin') {
        return allUsers;
    }
    
    // Member רואה את כולם (Admin, Member, User)
    if (loggedInUser.role === 'special friend') {
        return allUsers;
    }

    // User (משתמש רגיל) רואה רק משתמשים רגילים (User)
    if (loggedInUser.role === 'User') {
        return allUsers.filter(u => u.role === 'User');
    }

    return [];
  }

  private getUsersFromStorage(): User[] {
    const usersJson = localStorage.getItem(USERS_STORAGE_KEY);
    return usersJson ? JSON.parse(usersJson) : [];
  }

  private saveUsersToStorage(users: User[]): void {
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
  }

  private saveLoggedInUserToStorage(user: User | null): void {
    if (user) {
      localStorage.setItem(LOGGED_IN_USER_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(LOGGED_IN_USER_KEY);
    }
    this.loggedInUserSubject.next(user); 
  }

  private getLoggedInUserFromStorage(): User | null {
    const userJson = localStorage.getItem(LOGGED_IN_USER_KEY);
    return userJson ? JSON.parse(userJson) : null;
  }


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
    return this.loggedInUser$.pipe(
      (obs) => new Observable<boolean>(subscriber => {
        obs.subscribe(user => subscriber.next(!!user));
      })
    );
  }

  public isUserAdmin(): Observable<boolean> {
    return this.loggedInUser$.pipe(
      (obs) => new Observable<boolean>(subscriber => {
        obs.subscribe(user => subscriber.next(user?.role === 'Admin'));
      })
    );
  }

 


  public getAllUsers(): User[] {
    
    return this.getUsersFromStorage();
  }

  public getUserById(id: string): User | undefined {
    return this.getUsersFromStorage().find(u => u.id === id);
  }

  public saveUser(user: User): void {
    const users = this.getUsersFromStorage();
    const index = users.findIndex(u => u.id === user.id);

    if (index > -1) {
      users[index] = user;
    } else {
      user.id = (Date.now() + Math.random()).toString(); 
      users.push(user);
    }

    this.saveUsersToStorage(users);
  }

  public deleteUser(id: string): void {
    let users = this.getUsersFromStorage();
    users = users.filter(u => u.id !== id);
    this.saveUsersToStorage(users);
  }
}