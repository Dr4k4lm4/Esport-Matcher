import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../auth/auth.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.scss']
})
export class ProfileComponent {
    title = 'Esport Matcher';

    constructor(
        private auth: AuthService,
        private route: Router
    ) {}

    logout() {
        this.auth.logout();
        this.route.navigate(['/login']);
    }
}