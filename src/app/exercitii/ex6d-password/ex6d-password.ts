import { Component, OnInit, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
@Component({
  selector: 'app-ex6d-password',
  templateUrl: './ex6d-password.html',
})
export class Ex6dPassword {
  private readonly http = inject(HttpClient);
  users = signal<any[]>([]);
  selectedUserId = signal('');
  newPassword = signal('');
  successText = signal('');
  errorDetails = signal('');

  ngOnInit() {
    this.http.get<any[]>('/users-api/api/users').subscribe({
      next: (list) => {
        this.users.set(list);
        if (list.length > 0) {
          this.selectedUserId.set(list[0].id);
        }
      },
    });
  }
  
  changePassword() {
    this.successText.set('');

    this.http
      .put(`/users-api/api/users/${this.selectedUserId()}/password`, {
        newPassword: this.newPassword(),
      })
      .subscribe({
        next: () => {
          this.successText.set('Parola a fost schimbată');
          this.newPassword.set('');
        },
      });
  }
  


}
