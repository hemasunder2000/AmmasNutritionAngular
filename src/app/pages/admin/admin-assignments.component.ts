import { Component, inject } from '@angular/core';
import { DataService } from '../../services/data.service';
import { NgFor } from '@angular/common';

@Component({
  standalone:true,
  selector:'app-admin-assignments',
  imports:[NgFor],
  template:`
  <section class="space-y-6">
    <header>
      <h1 class="text-2xl font-heading font-semibold tracking-tight">Assignments</h1>
      <p class="text-muted-foreground text-sm">Drag & drop board placeholder for order assignments.</p>
    </header>
    <div class="grid md:grid-cols-3 gap-6 text-xs">
      <div class="role-card p-3" *ngFor="let col of columns">
        <h2 class="font-semibold mb-2 tracking-wide">{{col.title}}</h2>
        <ul class="space-y-2">
          <li *ngFor="let o of col.orders()" class="p-2 rounded bg-[hsla(var(--primary)/0.08)] flex justify-between"><span>{{o.id}}</span><span class="font-mono">₹{{o.total}}</span></li>
        </ul>
      </div>
    </div>
  </section>
  `
})
export class AdminAssignmentsComponent { 
  ds = inject(DataService);
  columns = [
    { title:'Unassigned', orders: () => this.ds.orders().filter(o=>!o.assignedAgentId) },
    { title:'Agent A', orders: () => this.ds.orders().filter(o=>o.assignedAgentId==='agent-1') },
    { title:'Agent B', orders: () => this.ds.orders().filter(o=>o.assignedAgentId==='agent-2') }
  ];
}
