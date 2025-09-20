import { Component, inject } from '@angular/core';
import { DataService } from '../../services/data.service';
import { NgFor } from '@angular/common';

@Component({
  standalone:true,
  selector:'app-admin-users',
  imports:[NgFor],
  template:`
  <section class="space-y-6">
    <header>
      <h1 class="text-2xl font-heading font-semibold tracking-tight">Users</h1>
      <p class="text-muted-foreground text-sm">Customers & Agents overview (mock placeholder).</p>
    </header>
    <div class="grid md:grid-cols-2 gap-6">
      <div class="role-card p-4">
        <h2 class="font-semibold mb-2 text-sm tracking-wide">Customers</h2>
        <ul class="space-y-1 text-xs">
          <li *ngFor="let c of ds.customers()" class="flex justify-between"><span>{{c.name}}</span><span class="font-mono">₹{{c.totalSpent}}</span></li>
        </ul>
      </div>
      <div class="role-card p-4">
        <h2 class="font-semibold mb-2 text-sm tracking-wide">Agents</h2>
        <ul class="space-y-1 text-xs">
          <li *ngFor="let a of ds.agents()" class="flex justify-between"><span>{{a.name}}</span><span class="font-mono">{{a.deliveries}} del.</span></li>
        </ul>
      </div>
    </div>
  </section>
  `
})
export class AdminUsersComponent { ds = inject(DataService); }
