import { Component } from '@angular/core';
import { Router, NavigationEnd, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { filter } from 'rxjs/operators';
import { AuthService } from './auth/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterModule, CommonModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'Esport Matcher';
  currentRoute = '';
  showFooter = false;
  isOnHome = false;
  isOnProfile = false;
  username: string | null = null; // ✅ nouveau

  constructor(private router: Router, private authService: AuthService) {
    // 🔹 Écoute du changement de route
    this.router.events.pipe(filter(event => event instanceof NavigationEnd)).subscribe((event: any) => {
      this.currentRoute = event.urlAfterRedirects;
      this.showFooter = this.currentRoute.startsWith('/login') || this.currentRoute.startsWith('/register');
      this.isOnHome = this.currentRoute.startsWith('/home');
      this.isOnProfile = this.currentRoute.startsWith('/profile');
    });

    // 🔹 Écoute du user actuel
    this.authService.currentUser$.subscribe(user => {
      this.username = user?.username || null;
    });

    // 🔹 Récupérer le user actuel au démarrage (si token déjà présent)
    if (this.authService.isLoggedIn()) {
      this.authService.getCurrentUser().subscribe();
    }
  }

  goToHome() {
    if (!this.isOnHome) this.router.navigate(['/home']);
  }

  goToProfile() {
    this.router.navigate(['/profile']);
  }
}
