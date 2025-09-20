import { Component, inject } from '@angular/core';
import { DataService } from '../../services/data.service';
import { NgFor, DatePipe } from '@angular/common';

@Component({
  standalone:true,
  selector:'app-admin-b2b',
  imports:[NgFor, DatePipe],
  template:`
  <section class="space-y-6">
    <header>
      <h1 class="text-2xl font-heading font-semibold tracking-tight">B2B Quotes</h1>
      <p class="text-muted-foreground text-sm">Pipeline of current wholesale opportunities.</p>
    </header>
    <div class="role-table-wrapper">
      <table class="role-table">
        <thead><tr><th>Company</th><th>Volume</th><th>Status</th><th>Submitted</th></tr></thead>
        <tbody>
          <tr *ngFor="let q of ds.b2bQuotes()">
            <td>{{q.company}}</td>
            <td class="font-mono text-[10px]">{{q.volume}}</td>
            <td>{{q.status}}</td>
            <td class="text-[10px] text-muted-foreground">{{q.submittedAt | date:'MMM d'}}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
  `
})
export class AdminB2BComponent { ds = inject(DataService); }
