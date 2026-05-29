import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class GameService {

  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:8080/game';

  startGame(){
    return this.http.get(`${this.apiUrl}/new`);
  }

  guess(gameId: number, word: string){
    return this.http.post(`${this.apiUrl}/guess`, { gameId, word });
  }
  
  getHistory(){
    return this.http.get(`${this.apiUrl}/history`);
  }
  
  constructor() { }
}
