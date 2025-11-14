import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
})
export class LoginComponent {
  title = 'Esport Matcher';
  username = '';
  password = '';
  errorMessage = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  login() {
    this.authService.login({ username: this.username, password: this.password }).subscribe({
      next: (res: any) => {
        this.authService.saveToken(res.access_token);
        this.router.navigate(['/home']);
      },
      error: (err) => {
        if (err.status === 400) {
          this.errorMessage = "Utilisateur inexistant ou mot de passe incorrect. Vous pouvez vous inscrire.";
        } else {
          this.errorMessage = "Erreur de connexion ❌";
        }
      }
    });
  }

  goToRegister() {
    this.router.navigate(['/register']);
  }
}
