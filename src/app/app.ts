import { Component, signal } from '@angular/core';
import { RouterOutlet, Router } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  imports: [RouterOutlet, FormsModule, ReactiveFormsModule, CommonModule],
})
export class App {
  protected readonly title = signal('finalProjectNMH');
  isLoggedIn = false;

  constructor(private router: Router, private auth: AuthService) {
    this.auth.isLoggedIn().subscribe(val => this.isLoggedIn = val);
  }

  goHome() {
    this.router.navigateByUrl('/');
  }

  logout() {
    this.auth.logout();
    this.router.navigateByUrl('/login');
  }

  changeButtonColor(event: Event, color: string) {
  const target = event.target as HTMLButtonElement;
  target.style.background = color;
}
}