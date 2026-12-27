import { Injectable, signal } from '@angular/core';

export interface Notification {
  kind: 'success' | 'danger';
  text: string;
}

/** Status messages shown at the top of the page (replaces the old alert() dialogs). */
@Injectable({ providedIn: 'root' })
export class Notifier {
  readonly current = signal<Notification | null>(null);

  success(text: string): void {
    this.current.set({ kind: 'success', text });
  }

  error(text: string): void {
    this.current.set({ kind: 'danger', text });
  }

  clear(): void {
    this.current.set(null);
  }
}
