import { Component,inject,signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';

interface User {
  id:string;
  firstname: string;
  lastname: string;
  email: string;
  age: number;
}

@Component({
  selector: 'app-ex5a-create',
  templateUrl: './ex5a-create.html',
})
export class Ex5aCreate {
  private readonly http = inject(HttpClient);

  protected readonly firstName = signal<string>('');
  protected readonly lastName = signal<string>('');
  protected readonly email = signal<string>('');
  protected readonly age = signal<number>(25);
  protected readonly created = signal<User | null>(null);

  protected create(): void {
    this.http
      .post<User>('/users-api/api/users', {
        firstName: this.firstName(),
        lastName: this.lastName(),
        email: this.email(),
        age: this.age(),
      })
      .subscribe({
        next: (user) => this.created.set(user),
      });
  }

}
