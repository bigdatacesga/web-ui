import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../core/auth.service';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
})
export class Login {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  protected readonly homepage = 'https://hadoop.cesga.es/bdwebpage/';
  protected readonly user = { username: '', password: '' };
  protected readonly message = signal('');

  protected login(): void {
    this.auth.login(this.user.username, this.user.password).subscribe({
      next: () => void this.router.navigate(['/cdh']),
      error: () => this.message.set('Error: Invalid user or password'),
    });
  }
}
