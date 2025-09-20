import { Component, inject } from '@angular/core';
import { DataService } from '../../services/data.service';
import { NgFor } from '@angular/common';

@Component({
  standalone:true,
  selector:'app-admin-agents',
  imports:[NgFor],
  template:`
  <section class="space-y-6">
    <header>
      <h1 class="text-2xl font-heading font-semibold tracking-tight">Agents</h1>
      <p class="text-muted-foreground text-sm">Delivery agent performance snapshot.</p>
    </header>
    <div class="grid md:grid-cols-2 gap-6 text-xs">
      <div *ngFor="let a of ds.agents()" class="role-card p-4 space-y-2">
        <div class="flex justify-between"><span class="font-semibold">{{a.name}}</span><span>{{a.deliveries}} deliveries</span></div>
        <div class="h-2 bg-[var(--rt-muted)] rounded overflow-hidden">
          <div class="h-full bg-[hsl(var(--primary))]" [style.width.%]="a.successRate*100"></div>
        </div>
        <div class="text-[10px] text-muted-foreground">Success {{(a.successRate*100)| number:'1.0-0'}}%</div>
      </div>
    </div>
  </section>
  `
})
export class AdminAgentsComponent { ds = inject(DataService); }
