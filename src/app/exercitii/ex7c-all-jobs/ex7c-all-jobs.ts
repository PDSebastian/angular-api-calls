import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';

@Component({
  selector: 'app-ex7c-all-jobs',
  templateUrl: './ex7c-all-jobs.html',
})
export class Ex7cAllJobs {
  private readonly http=inject(HttpClient);
  
  jobs=signal<any[]>([]);
  private getStatusNames=['In coada','Ruleaza','Gata','Esuat'];

  ngOnInit() {
    this.reload();
  }
  reload(){
    this.http.get<any[]>('/jobs-api/jobs').subscribe({
      next: (list) => {
        this.jobs.set(list);
      },
    });
  }
  getStatusName(status: number) {
    return this.getStatusNames[status] ?? '';
  }
  


}
