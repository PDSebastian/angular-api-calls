import { Component, inject, signal } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-ex5c-conflict',
  templateUrl: './ex5c-conflict.html',
})
export class Ex5cConflict {
  private readonly http = inject(HttpClient);
  protected readonly email = signal('ana.stefanescu@yahoo.com');
  protected readonly conflict = signal('');

  protected create(): void {
    this.conflict.set('');

    this.http
      .post('/users-api/api/users', {
        firstName: 'Ana',
        lastName: 'Stefanescu',
        email: this.email(),
        password: 'Password123',
        age: 25,
      })
      .subscribe({
        error: (err: HttpErrorResponse) => {
          if (err.status === 409) {
            this.conflict.set(`Emailul e deja folosit: ${err.error?.message ?? ''}`);
          }
        },
      });
  }


}
