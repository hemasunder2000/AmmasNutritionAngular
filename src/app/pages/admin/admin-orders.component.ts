import { Component, inject } from '@angular/core';
import { DataService } from '../../services/data.service';
import { NgFor, DatePipe } from '@angular/common';

@Component({
  standalone:true,
  selector:'app-admin-orders',
  imports:[NgFor, DatePipe],
  template:`
  <section class="space-y-6">
    <header>
      <h1 class="text-2xl font-heading font-semibold tracking-tight">Orders</h1>
      <p class="text-muted-foreground text-sm">Operational view of all recent orders.</p>
    </header>
    <div class="role-table-wrapper">
      <table class="role-table">
        <thead><tr><th>ID</th><th>Customer</th><th>Total (₹)</th><th>Status</th><th>Placed</th></tr></thead>
        <tbody>
          <tr *ngFor="let o of ds.orders()">
            <td class="font-mono text-[10px]">{{o.id}}</td>
            <td>{{o.customerName}}</td>
            <td>₹{{o.total}}</td>
            <td>{{o.status}}</td>
            <td class="text-[10px] text-muted-foreground">{{o.placedAt | date:'MMM d, HH:mm'}}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
  `
})
export class AdminOrdersComponent { ds = inject(DataService); }
