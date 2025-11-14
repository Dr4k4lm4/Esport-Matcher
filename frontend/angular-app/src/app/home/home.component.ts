import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../auth/auth.service';
import {MatCardModule} from '@angular/material/card';


@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
  imports: [MatCardModule, RouterModule]
})
export class HomeComponent {
    title = 'Esport Matcher';

    constructor(
      private router: Router,
      private authService: AuthService
    ) {}
}
