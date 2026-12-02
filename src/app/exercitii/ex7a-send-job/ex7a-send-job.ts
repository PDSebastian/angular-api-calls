import { Component, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-ex7a-send-job',
  templateUrl: './ex7a-send-job.html',
})
export class Ex7aSendJob {
  private readonly http = inject(HttpClient);
  type = signal('email');
  jobId = signal('');

  sendJob() {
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

}
