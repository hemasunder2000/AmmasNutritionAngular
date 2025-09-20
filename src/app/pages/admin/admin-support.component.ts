import { Component, inject } from '@angular/core';
import { DataService } from '../../services/data.service';
import { NgFor, DatePipe } from '@angular/common';

@Component({
  standalone:true,
  selector:'app-admin-support',
  imports:[NgFor, DatePipe],
  template:`
  <section class="space-y-6">
    <header>
      <h1 class="text-2xl font-heading font-semibold tracking-tight">Support</h1>
      <p class="text-muted-foreground text-sm">Ticket workload overview.</p>
    </header>
    <div class="role-table-wrapper max-h-96">
      <table class="role-table">
        <thead><tr><th>Subject</th><th>Status</th><th>Created</th></tr></thead>
        <tbody>
          <tr *ngFor="let t of ds.tickets()">
            <td>{{t.subject}}</td>
            <td>{{t.status}}</td>
            <td class="text-[10px] text-muted-foreground">{{t.createdAt | date:'MMM d'}}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
  `
})
export class AdminSupportComponent { ds = inject(DataService); }
