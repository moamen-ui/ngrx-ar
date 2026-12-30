import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'ngrx-not-found-page',
  imports: [RouterLink],
  template: `
    <h1>الصفحة غير موجودة</h1>
    <p>ربما تغيّر عنوانها أو كُتب الرابط بصورة غير صحيحة.</p>
    <p><a routerLink="/">العودة إلى الصفحة الرئيسية</a></p>
  `,
  styles: [
    `
      :host {
        display: block;
        min-height: 60vh;
        padding: 96px 32px;
        text-align: center;
      }

      p {
        margin-top: 16px;
      }
    `,
  ],
})
export default class NotFoundPageComponent {}
