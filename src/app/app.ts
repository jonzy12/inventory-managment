import { Component, OnInit } from '@angular/core';
import { Router, RouterModule, RouterOutlet } from '@angular/router'; 
import { Observable } from 'rxjs';
import { CommonModule, AsyncPipe } from '@angular/common'; 
import { UserService } from './services/user';

@Component({
  selector: 'app-root',
  imports: [CommonModule, RouterModule, RouterOutlet, AsyncPipe], 
  standalone: true, 
  templateUrl: './app.html', 
  styleUrls: ['./app.css']
})

export class AppComponent implements OnInit {
  title = 'User Management App';
  isLoggedIn$: Observable<boolean> | undefined;
  loggedInUsername$: Observable<string | null> | undefined;

  constructor(private userService: UserService, private router: Router) {}

  ngOnInit(): void {
    this.isLoggedIn$ = this.userService.isLoggedIn();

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