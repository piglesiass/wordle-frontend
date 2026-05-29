import { Component, inject, signal, WritableSignal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { GameService } from '../../services/game.service';
import {MatToolbarModule} from '@angular/material/toolbar';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-game',
  imports: [RouterLink, MatToolbarModule, NgClass],
  templateUrl: './game.component.html',
  styleUrl: './game.component.scss'
})
export class GameComponent {

  
  private gameService = inject(GameService);
  private router = inject(Router);
  keyboard = [
    ['Q','W','E','R','T','Y','U','I','O','P'],
    ['A','S','D','F','G','H','J','K','L'],
    ['ENTER','Z','X','C','V','B','N','M','⌫']
  ];
  gameId: WritableSignal<number | null> = signal(null);
  currentGuess: WritableSignal<string> = signal('');
  gameStatus: WritableSignal<string> = signal('IN_PROGRESS');

  currentRow: WritableSignal<number>= signal(0);

  secretWord: WritableSignal<string> = signal('');

  letterResults: WritableSignal<{[key: string]: string}> = signal({});

  board = signal<{letter: string, result: string}[][]>(
    Array(6).fill(null).map(() => Array(5).fill({letter: '', result: ''}))
  );

  ngOnInit(){
    this.gameService.startGame().subscribe({
      next: (response: any)=> {
        this.gameId.set(response.gameId);
      },
      error: (err) => {
        console.error('Error al iniciar el juego', err);
        this.router.navigate(['/login']);
      }
    });
  }

  onKeyPress(letter: string){
    if (this.currentGuess().length<5){
      this.currentGuess.set(this.currentGuess() + letter);
    }
  }

  onDelete(){
    this.currentGuess.set(this.currentGuess().slice(0, -1));
  }

  onEnter(){
    if(this.gameStatus() !== 'IN_PROGRESS') return;
    if (this.currentGuess().length === 5 && this.gameId()){
      this.gameService.guess(this.gameId()!, this.currentGuess()).subscribe({ 
        next: (response: any) => {
          const lastAttempt= response.letter[response.letter.length - 1];
          const currentRow = 6-response.tries -1;
          const newBoard = this.board().map(row => [...row]);

          newBoard[currentRow] = lastAttempt.map((result: string, i: number) => ({ letter: this.currentGuess()[i], result: result }));
          
          const priority: {[key: string]: number} = {'CORRECT': 3, 'PRESENT': 2, 'ABSENT': 1};
          const newLetterResults = {...this.letterResults()};

          lastAttempt.forEach((result: string, i: number) => {
            const letter = this.currentGuess()[i].toLocaleUpperCase();
            const current = newLetterResults[letter];
            if (!current || priority[result] > priority[current]){
              newLetterResults[letter] = result;
            }
          });
          this.letterResults.set(newLetterResults);
          this.board.set(newBoard);
          this.gameStatus.set(response.status);
          this.currentGuess.set('');
          this.currentRow.set(this.currentRow() + 1);
          if (response.word) {
            this.secretWord.set(response.word);
          }

        }
      });
    }
  }

  onKeyClick(key: string){
    if(key === 'ENTER'){
      this.onEnter();
    } else if (key=== '⌫'){
      this.onDelete();
    }else{
      this.onKeyPress(key);
    }
  }

}
