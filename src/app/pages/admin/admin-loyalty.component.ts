import { Component, inject } from '@angular/core';
import { DataService } from '../../services/data.service';
import { NgFor } from '@angular/common';

@Component({
  standalone:true,
  selector:'app-admin-loyalty',
  imports:[NgFor],
  template:`
  <section class="space-y-6">
    <header>
      <h1 class="text-2xl font-heading font-semibold tracking-tight">Loyalty</h1>
      <p class="text-muted-foreground text-sm">Program metrics (placeholder).</p>
    </header>
    <div class="role-card p-5">
      <h2 class="font-semibold text-sm mb-4 tracking-wide">Points Distribution</h2>
      <ul class="text-xs space-y-1">
        <li *ngFor="let c of ds.customers()">{{c.name}} — <span class="font-mono">{{c.points}} pts</span></li>
      </ul>
    </div>
  </section>
  `
})
export class AdminLoyaltyComponent { ds = inject(DataService); }
