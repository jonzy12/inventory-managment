import { Component, OnInit } from '@angular/core';
import { UserService } from '../services/user';
import { User } from '../models/user.model';
import { CommonModule } from '@angular/common'; 
import { RouterModule } from '@angular/router'; 

@Component({
  selector: 'app-user-list',
  imports: [CommonModule, RouterModule], 
  standalone: true, 
  templateUrl: './user-list.html',
  styleUrls: ['./user-list.css']
})

export class UserListComponent implements OnInit {
  users: User[] = [];
  isAdmin: boolean = false;

  constructor(private userService: UserService) { }

  ngOnInit(): void {
    this.loadUsers();
    this.userService.isUserAdmin().subscribe(isAdmin => {
      this.isAdmin = isAdmin;
    });
  }

  loadUsers(): void {
    this.users = this.userService.getAllUsers();
  }

  deleteUser(id: string): void {
    if (confirm('בטוח שברצונך למחוק משתמש זה?')) {
      this.userService.deleteUser(id);
      this.loadUsers(); 
    }
  }
}