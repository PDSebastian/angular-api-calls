import { Component, inject, signal } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpResponse } from '@angular/common/http';

@Component({
  selector: 'app-ex5b-validation-errors',
  templateUrl: './ex5b-validation-errors.html',
})
export class Ex5bValidationErrors {
  private readonly http = inject(HttpClient);
  protected readonly firstname = signal('');
  protected readonly lastname = signal('');
  protected readonly email = signal('');
  protected readonly message = signal('');
  protected readonly details = signal<string[]>([]);

  protected submit(): void {
    this.message.set('');
    this.details.set([]);

    this.http
      .post('/users-api/api/users', {
        firstName: this.firstname(),
        lastName: 'Test',
        email: this.email(),
        age: 20,
      })
      .subscribe({
        error: (err: HttpErrorResponse) => {
          this.message.set(err.error?.message ?? '');
          this.details.set(err.error?.details ?? []);
        },
      });
  }

}
