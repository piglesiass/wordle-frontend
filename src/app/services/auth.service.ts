import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  
  constructor() { }

  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:8080/auth';

  login(username: string, password: string) {
    return this.http.post<{token: string}>(`${this.apiUrl}/login`, { username, password} )
  }

  register(username: string, email: string, password: string){
    return this.http.post<{token: string}>(`${this.apiUrl}/register`, { username, email, password})
  }

  logout(){
    localStorage.removeItem('token');
  }

  isLoggedIn(): boolean{
    if (localStorage.getItem('token')){
      return true;
    }else{
      return false;
    }
  }

}
