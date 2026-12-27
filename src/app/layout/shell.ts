import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../core/auth.service';
import { Notifier } from '../core/notifier.service';

/** Page layout: top bar, side menu and the area where the views are rendered. */
@Component({
  selector: 'app-shell',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './shell.html',
})
export class Shell {
  private readonly router = inject(Router);
  protected readonly auth = inject(AuthService);
  protected readonly notifier = inject(Notifier);

  /** Whether the side menu is unfolded on small screens. */
  protected readonly menuOpen = signal(false);
  protected readonly paasOpen = signal(false);
  protected readonly settingsOpen = signal(false);

  protected logout(): void {
    this.auth.logout();
    void this.router.navigate(['/login']);
  }
}
