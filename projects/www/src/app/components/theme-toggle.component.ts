import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { ThemeService } from '../services/theme.service';

@Component({
  selector: 'ngrx-theme-toggle',
  standalone: true,
  imports: [MatButtonModule, MatIconModule],
  template: `
    <button
      mat-icon-button
      type="button"
      (click)="themeService.toggle()"
      [title]="
        themeService.theme() === 'dark'
          ? 'التبديل إلى الوضع الفاتح'
          : 'التبديل إلى الوضع الداكن'
      "
      [attr.aria-label]="
        themeService.theme() === 'dark'
          ? 'التبديل إلى الوضع الفاتح'
          : 'التبديل إلى الوضع الداكن'
      "
    >
      <mat-icon>
        {{ themeService.theme() === 'dark' ? 'light' : 'dark' }}_mode
      </mat-icon>
    </button>
  `,
})
export class ThemeToggleComponent {
  themeService = inject(ThemeService);
}
