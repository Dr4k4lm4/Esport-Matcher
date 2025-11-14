import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-game-list',
  standalone: true,
  imports: [CommonModule, MatCardModule],
  templateUrl: './game-list.component.html',
  styleUrls: ['./game-list.component.scss']
})
export class GameListComponent {
  games = [
    { name: 'League of Legends', route: 'league-of-legends', image: 'assets/lol.png' },
    { name: 'Valorant', route: 'valorant', image: 'assets/valorant.png' },
    { name: 'CS2', route: 'cs2', image: 'assets/cs2.png' },
  ];

  constructor(private router: Router) {}

  openGame(gameRoute: string) {
    this.router.navigate([`/home/game/${gameRoute}`]);
  }
}
