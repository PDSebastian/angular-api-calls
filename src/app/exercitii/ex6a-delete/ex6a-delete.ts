import { Component, OnInit, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-ex6a-delete',
  templateUrl: './ex6a-delete.html',
})
export class Ex6aDelete implements OnInit {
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

  deleteUser(id: string) {
    this.http.delete(`/users-api/api/users/${id}`).subscribe({
      next: () => {
        this.users.update((list) => list.filter((u) => u.id !== id));
      },
    });
  }
}
