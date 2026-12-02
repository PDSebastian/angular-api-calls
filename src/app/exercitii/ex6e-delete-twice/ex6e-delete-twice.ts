import { Component, OnInit, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-ex6e-delete-twice',
  templateUrl: './ex6e-delete-twice.html',
})

export class Ex6eDeleteTwice {
  private readonly http = inject(HttpClient);
  users = signal<any[]>([]);
  logs = signal<string[]>([]);

  ngOnInit() {
    this.reloadUsers();
  }
  reloadUsers() {
    this.http.get<any[]>('/users-api/api/users').subscribe({
      next: (list) => {
        this.users.set(list);
      },
    });
  }
  deleteTwice(id: string) {
    this.http
      .delete(`/users-api/api/users/${id}`, { observe: 'response' })
      .subscribe({
        next: (res) => {
          this.logs.update((list) => [...list, `${res.status}: șters`]);
        },
       
      });
  }


}
