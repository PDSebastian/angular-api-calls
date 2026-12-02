import { Component, OnInit, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-ex6b-younger',
  templateUrl: './ex6b-younger.html',
})
export class Ex6bYounger {
  private http = inject(HttpClient);
  users = signal<any[]>([]);

  ngOnInit() {
    this.loadUsers();
  }

  loadUsers() {
    this.http.get<any[]>('/users-api/api/users').subscribe({
      next: (list) => {
        this.users.set(list);
      },
    });
  }
  makeYounger(user: any) {
    this.http
      .patch<any>(`/users-api/api/users/${user.id}`, {
        age: user.age - 1,
      })
      .subscribe({
        next: (updatedUser) => {
          this.users.update((list) => list.map((u) => (u.id === updatedUser.id ? updatedUser : u)));
        },
      });
  }

  
}
