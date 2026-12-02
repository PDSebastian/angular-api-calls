import { Component, OnInit, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http'

@Component({
  selector: 'app-ex6c-rename',
  templateUrl: './ex6c-rename.html',
})
export class Ex6cRename {
  private readonly http = inject(HttpClient);
  users = signal<any[]>([]);
  selectedUser = signal<any>(null);
  newFirstName = signal('');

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

  selectUser(user: any) {
    this.selectedUser.set(user);
  }
 saveName() {
    const current = this.selectedUser();
    if (!current) return;

    this.http
      .patch<any>(`/users-api/api/users/${current.id}`, {
        firstName: this.newFirstName(),
      })
      .subscribe({
        next: (updatedUser) => {
          this.users.update((list) =>
            list.map((u) => (u.id === updatedUser.id ? updatedUser : u)),
          );
          this.selectedUser.set(null);
        },
      });
  }


}
