import { Component, OnInit } from '@angular/core';
import { Router, RouterModule, RouterOutlet } from '@angular/router'; // ייבוא RouterModule, RouterOutlet
import { Observable } from 'rxjs';
import { CommonModule, AsyncPipe } from '@angular/common'; // ייבוא CommonModule, AsyncPipe
import { UserService } from './services/user';

@Component({
  selector: 'app-root',
  // חשוב: ברכיב Standalone, חייבים לייבא את CommonModule וכו'
  imports: [CommonModule, RouterModule, RouterOutlet, AsyncPipe], // הוספת הייבוא החסר!
  standalone: true, // הנחה שמדובר ברכיב Standalone
  templateUrl: './app.html', 
  styleUrls: ['./app.css']
})

export class AppComponent implements OnInit {
  title = 'User Management App';
  isLoggedIn$: Observable<boolean> | undefined;
  loggedInUsername$: Observable<string | null> | undefined;

  // DI של UserService וה-Router
  constructor(private userService: UserService, private router: Router) {}

  ngOnInit(): void {
    // מנוי לסטטוס Login באמצעות ה-Service
    this.isLoggedIn$ = this.userService.isLoggedIn();

    // מנוי לשם המשתמש המחובר
    this.loggedInUsername$ = this.userService.loggedInUser$.pipe(
      (obs) => new Observable<string | null>(subscriber => {
        obs.subscribe(user => subscriber.next(user ? user.username : null));
      })
    );
  }

  logout(): void {
    this.userService.logout();
    this.router.navigate(['/login']);
  }
}