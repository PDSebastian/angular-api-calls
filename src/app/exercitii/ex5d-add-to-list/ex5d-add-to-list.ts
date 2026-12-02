import { Component, inject ,signal, OnInit, } from '@angular/core';
import { HttpClient } from '@angular/common/http';


interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
}
@Component({
  selector: 'app-ex5d-add-to-list',
  templateUrl: './ex5d-add-to-list.html',
})
export class Ex5dAddToList {
  private readonly http = inject(HttpClient);

  protected readonly users = signal<User[]>([]);
  protected readonly firstName = signal('');
  protected readonly lastName = signal('');
  protected readonly email = signal('');

  ngOnInit(): void {
    this.http.get<User[]>('/users-api/api/users').subscribe({
      next: (list) => this.users.set(list),
    });
  }
  protected add(): void {
    this.http
      .post<User>('/users-api/api/users', {
        firstName: this.firstName(),
        lastName: this.lastName(),
        email: this.email(),
      })
      .subscribe({
        next: (user) => {
          this.users.update((list) => [...list, user]);
          this.firstName.set('');
          this.lastName.set('');
          this.email.set('');
        },
      });
  }
}
