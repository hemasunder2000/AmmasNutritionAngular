import { Component, inject, signal, computed } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { DataService } from '../../services/data.service';
import { ToastService } from '../../services/toast.service';
import { AuthService } from '../../services/auth.service';
import { StatusStepperComponent } from '../../components/visuals';

@Component({
  standalone: true,
  selector: 'app-agent-dashboard',
  imports: [NgFor, NgIf, StatusStepperComponent],
  template: `
  <section class="pt-28 pb-20 container mx-auto px-4 space-y-12">
    <header class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
      <div>
        <h1 class="text-3xl font-heading font-bold mb-2">Delivery Operations</h1>
        <p class="text-muted-foreground">Claim, track and fulfill assigned customer orders</p>
      </div>
      <div class="flex gap-3 bg-card border rounded-lg p-2 w-fit">
        <button *ngFor="let t of tabs" (click)="activeTab.set(t.key)" class="px-4 py-1.5 rounded-md text-sm font-medium transition"
          [class.bg-primary]="activeTab()==t.key" [class.text-primary-foreground]="activeTab()==t.key"
          [class.text-muted-foreground]="activeTab()!=t.key">{{t.label}}
          <span class="ml-1 text-[10px] px-1.5 py-0.5 rounded bg-muted" *ngIf="t.count !== undefined">{{t.count}}</span>
        </button>
      </div>
    </header>

    <div class="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
      <div *ngFor="let o of filteredOrders()" class="group relative rounded-xl border bg-card p-5 flex flex-col gap-4 shadow-sm hover:shadow-md transition overflow-hidden">
        <div class="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-5 bg-gradient-to-br from-primary to-secondary transition"></div>
        <div class="flex items-start justify-between gap-3">
          <div>
            <h3 class="font-semibold tracking-tight">Order {{o.id}}</h3>
            <p class="text-xs text-muted-foreground">Placed {{o.placedAt | date:'MMM d, HH:mm'}}</p>
          </div>
          <span class="text-[10px] px-2 py-1 rounded-full font-medium"
            [ngClass]="statusBadge(o.status)">{{o.status}}</span>
        </div>
        <div class="text-sm space-y-1">
          <p><span class="text-muted-foreground">Customer:</span> {{o.customerName}}</p>
          <p><span class="text-muted-foreground">Amount:</span> ₹{{o.total}}</p>
          <p *ngIf="o.assignedAgentId" class="text-xs">Assigned → <span class="font-medium">{{agentName(o.assignedAgentId)}}</span></p>
        </div>
        <status-stepper [steps]="steps" [current]="o.status"></status-stepper>
        <div class="mt-auto pt-2 flex flex-wrap gap-2">
          <button *ngIf="!o.assignedAgentId" (click)="claim(o.id)" class="px-3 py-1.5 rounded-md text-xs bg-primary text-primary-foreground">Claim</button>
          <button *ngIf="o.assignedAgentId === myAgentId && o.status!=='Delivered'" (click)="advance(o)" class="px-3 py-1.5 rounded-md text-xs bg-secondary text-secondary-foreground">Next Stage</button>
          <button *ngIf="o.assignedAgentId === myAgentId && o.status!=='Delivered'" (click)="unassign(o.id)" class="px-3 py-1.5 rounded-md text-xs bg-muted">Unassign</button>
        </div>
        <div *ngIf="o.status==='Delivered'" class="text-[10px] text-green-600 font-medium mt-1">Completed</div>
      </div>
    </div>
    <div *ngIf="!filteredOrders().length" class="text-sm text-muted-foreground">No orders in this view.</div>
  </section>
  `
})
export class AgentDashboardComponent {
  ds = inject(DataService);
  toast = inject(ToastService);
  auth = inject(AuthService);
  steps = ['Pending','Preparing','Out for Delivery','Delivered'];
  activeTab = signal<'my'|'unassigned'|'all'>('my');

  myAgentId = 'a1'; // mapping from logged in agent email could be improved; static for mock

  tabs = computed(() => [
    { key:'my', label:'My Orders', count: this.ds.orders().filter(o=> o.assignedAgentId===this.myAgentId && o.status!=='Delivered').length },
    { key:'unassigned', label:'Unassigned', count: this.ds.orders().filter(o=> !o.assignedAgentId).length },
    { key:'all', label:'All', count: this.ds.orders().length }
  ])();

  filteredOrders = computed(() => {
    const list = this.ds.orders();
    switch(this.activeTab()){
      case 'my': return list.filter(o=> o.assignedAgentId===this.myAgentId && o.status!=='Delivered');
      case 'unassigned': return list.filter(o=> !o.assignedAgentId);
      default: return list;
    }
  });

  claim(id:string){
    this.ds.assignOrder(id,this.myAgentId);
    this.toast.success('Order '+id+' claimed');
  }
  unassign(id:string){
    this.ds.unassignOrder(id);
    this.toast.success('Order '+id+' unassigned');
  }
  advance(o:any){
    const next = this.steps[this.steps.indexOf(o.status)+1];
    if(!next) return;
    this.ds.updateOrderStatus(o.id,next as any);
    this.toast.success('Order '+o.id+' → '+next);
  }
  statusBadge(status:string){
    const map:any = {
      'Pending':'bg-amber-100 text-amber-700',
      'Preparing':'bg-blue-100 text-blue-700',
      'Out for Delivery':'bg-purple-100 text-purple-700',
      'Delivered':'bg-green-100 text-green-700'
    };
    return map[status] + ' shadow-sm';
  }
  agentName(id:string){
    const a = this.ds.agents().find(x=>x.id===id); return a? a.name : '—';
  }
}
