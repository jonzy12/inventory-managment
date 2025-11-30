export interface User {
  id: string; 
  username: string;
  email: string;
  role: 'Admin' | 'User'| 'special friend'; 
  isActive: boolean;
}