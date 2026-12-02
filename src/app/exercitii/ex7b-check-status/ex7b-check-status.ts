import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';

@Component({
  selector: 'app-ex7b-check-status',
  templateUrl: './ex7b-check-status.html',
})
export class Ex7bCheckStatus {
  private readonly http = inject(HttpClient);
  jobId = signal('');
  type = signal('email');
  statusText = signal('');

  private statusNames=['In coada','Ruleaza','Gata','Esuat'];

  sendJob() {
    this.statusText.set('');

    this.http
      .post<any>('/jobs-api/jobs', {
        type: this.type(),
        payload: 'Salut',
      })
      .subscribe({
        next: (res) => {
          this.jobId.set(res.jobId);
        },
      });
  }
 checkStatus() {
    this.http.get<any>(`/jobs-api/jobs/${this.jobId()}`).subscribe({
      next: (job) => {
        this.statusText.set(this.statusNames[job.status] ?? '');
      },
    });
  }




}
