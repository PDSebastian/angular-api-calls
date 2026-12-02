import { Component, inject, signal } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-ex5e-clear-on-success',
  templateUrl: './ex5e-clear-on-success.html',
})
export class Ex5eClearOnSuccess {
  private readonly http = inject(HttpClient);

  protected readonly firstName = signal('');
  protected readonly email = signal('');
  protected readonly statusText = signal('');

  protected save(): void {
    this.statusText.set('');

    this.http
      .post('/users-api/api/users', {
        firstName: this.firstName(),
        lastName: 'Test',
        email: this.email(),
        password: 'Password123',
        age: 25,
      })
      .subscribe({
        next: () => {
          this.firstName.set('');
          this.email.set('');
          this.statusText.set('Salvat');
        },
        error: (err: HttpErrorResponse) => {
          this.statusText.set(err.error?.message ?? `Status: ${err.status}`);
        },
      });
  }
}
