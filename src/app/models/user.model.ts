export interface User {
  id: string; // מזהה ייחודי של המשתמש
  username: string;
  email: string;
  role: 'Admin' | 'User' | 'Guest'; // שימוש ב-Literal Types לדוגמה
  isActive: boolean;
}