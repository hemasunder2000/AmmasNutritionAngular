import { Component, inject } from '@angular/core';
import { NgFor, DatePipe, NgIf } from '@angular/common';
import { DataService } from '../../services/data.service';
import { MiniLineChartComponent, MiniDonutChartComponent, BarChartComponent, PieChartComponent } from '../../components/charts';

@Component({
  standalone: true,
  selector: 'app-admin-dashboard',
  imports: [NgFor, DatePipe, NgIf, MiniLineChartComponent, MiniDonutChartComponent, BarChartComponent, PieChartComponent],
  template: `
  <div class="space-y-10">
          <!-- Expanded Hero Header -->
          <header class="relative overflow-hidden rounded-3xl p-10 md:p-14 flex flex-col gap-8 bg-[linear-gradient(135deg,var(--hero-grad-start,#f5f7fa),rgba(255,255,255,0))] role-card">
            <div class="absolute inset-0 pointer-events-none">
              <div class="absolute -top-24 -right-10 w-72 h-72 rounded-full bg-[hsla(var(--primary)/0.18)] blur-3xl opacity-70"></div>
              <div class="absolute bottom-0 -left-20 w-80 h-80 rounded-full bg-[hsla(var(--secondary)/0.18)] blur-3xl opacity-60"></div>
            </div>
            <div class="relative flex flex-col lg:flex-row lg:items-start gap-10">
              <div class="flex-1 space-y-5">
                <div class="flex items-center gap-3">
                  <img src="/assets/logo.png" alt="logo" class="h-12 w-12 rounded-xl shadow ring-2 ring-[hsla(var(--primary)/0.25)] bg-white/80 backdrop-blur" />
                  <div>
                    <h1 class="text-4xl md:text-5xl font-black font-heading tracking-tight leading-tight">Operational <span class="text-[hsl(var(--primary))]">Command</span> Center</h1>
                    <p class="text-sm text-muted-foreground tracking-wide uppercase">Real-Time Commerce • Fulfillment • Loyalty • Support</p>
                  </div>
                </div>
                <p class="text-base md:text-lg max-w-2xl text-muted-foreground leading-relaxed">Strategic control hub consolidating performance telemetry, order lifecycle heat, customer retention momentum and service responsiveness into one actionable surface.</p>
                <div class="flex flex-wrap gap-3 pt-2">
                  <span class="px-3 py-1.5 rounded-full text-[11px] font-semibold tracking-wide bg-[hsla(var(--primary)/0.12)] text-[hsl(var(--primary))]">In-Memory Mode</span>
                  <span class="px-3 py-1.5 rounded-full text-[11px] font-semibold tracking-wide bg-[hsla(var(--secondary)/0.12)] text-[hsl(var(--secondary))]">Demo Dataset</span>
                  <span class="px-3 py-1.5 rounded-full text-[11px] font-semibold tracking-wide bg-[hsla(var(--accent)/0.12)] text-[hsl(var(--accent))]">v1 Analytics Layer</span>
                </div>
              </div>
              <div class="w-full max-w-sm grid grid-cols-3 gap-4 self-start">
                 <div class="p-4 rounded-2xl border bg-[var(--rt-surface-alt)] relative overflow-hidden group">
                   <div class="absolute inset-0 bg-gradient-to-br from-[hsla(var(--primary)/0.15)] to-transparent opacity-70"></div>
                   <p class="text-3xl font-bold relative z-10">{{ ds.customers().length }}</p>
                   <p class="text-[10px] tracking-wide uppercase text-muted-foreground relative z-10">Customers</p>
                 </div>
                 <div class="p-4 rounded-2xl border bg-[var(--rt-surface-alt)] relative overflow-hidden group">
                   <div class="absolute inset-0 bg-gradient-to-br from-[hsla(var(--secondary)/0.15)] to-transparent opacity-70"></div>
                   <p class="text-3xl font-bold relative z-10">{{ ds.orders().length }}</p>
                   <p class="text-[10px] tracking-wide uppercase text-muted-foreground relative z-10">Orders</p>
                 </div>
                 <div class="p-4 rounded-2xl border bg-[var(--rt-surface-alt)] relative overflow-hidden group">
                   <div class="absolute inset-0 bg-gradient-to-br from-[hsla(var(--accent)/0.18)] to-transparent opacity-70"></div>
                   <p class="text-3xl font-bold relative z-10">₹{{ ds.totalRevenue() }}</p>
                   <p class="text-[10px] tracking-wide uppercase text-muted-foreground relative z-10">Revenue (7d)</p>
                 </div>
              </div>
            </div>
            <!-- Insights Row -->
            <div class="relative grid md:grid-cols-3 gap-4 pt-2">
              <div class="p-4 rounded-xl border bg-[var(--rt-surface-alt)] flex items-center gap-3 text-sm">
                <span class="text-lg">⚡</span>
                <div class="leading-tight">Fulfillment efficiency <span class="font-semibold text-[hsl(var(--primary))]">stable</span></div>
              </div>
              <div class="p-4 rounded-xl border bg-[var(--rt-surface-alt)] flex items-center gap-3 text-sm">
                <span class="text-lg">📈</span>
                <div class="leading-tight">Revenue momentum <span class="font-semibold text-green-600">+6%</span></div>
              </div>
              <div class="p-4 rounded-xl border bg-[var(--rt-surface-alt)] flex items-center gap-3 text-sm">
                <span class="text-lg">🎧</span>
                <div class="leading-tight">Tickets response <span class="font-semibold text-[hsl(var(--secondary))]">on target</span></div>
              </div>
            </div>
          </header>
          <!-- KPI Cards -->
          <div class="grid sm:grid-cols-2 xl:grid-cols-4 gap-5">
            <div class="role-kpi role-card hoverable fade-in group cursor-pointer" *ngFor="let stat of stats; let i = index" [style.animationDelay.ms]="i*60">
              <div class="flex items-start justify-between">
                <div class="kpi-label flex items-center gap-1"><span class="text-base leading-none">{{stat.icon}}</span>{{stat.label}}</div>
                <div class="text-[10px] px-2 py-0.5 rounded-full bg-[hsla(var(--primary)/0.15)] text-[hsl(var(--primary))] font-semibold tracking-wide" *ngIf="stat.key==='revenue'">INR</div>
              </div>
              <div class="kpi-value mt-1">{{stat.value}}</div>
              <div *ngIf="stat.trend !== undefined" class="kpi-trend flex items-center gap-1" [class.text-green-600]="stat.trend>=0" [class.text-red-600]="stat.trend<0">
                <span>{{stat.trend>=0? '+' : ''}}{{stat.trend}}%</span>
                <span class="inline-block w-8 h-1 rounded bg-[hsla(var(--primary)/0.25)] overflow-hidden">
                  <span class="block h-full bg-[hsl(var(--primary))]" [style.width.%]="Math.min(100, Math.abs(stat.trend)*4)"></span>
                </span>
              </div>
              <mini-line *ngIf="stat.spark" class="kpi-mini" [data]="stat.spark"></mini-line>
              <div class="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 text-[10px] p-2 bg-[var(--rt-surface-alt)] border-t border-[var(--rt-border)] leading-snug">
                {{stat.desc}}
              </div>
            </div>
          </div>

          <!-- Analytics Row -->
          <div class="grid 2xl:grid-cols-3 gap-8">
            <div class="2xl:col-span-2 grid md:grid-cols-2 gap-8">
              <!-- Sales Trend -->
              <div class="role-card p-5 flex flex-col relative overflow-hidden">
                <h2 class="font-heading font-semibold text-lg mb-2 flex items-center gap-2">7-Day Sales <span class="badge-soft badge-lime">Live</span></h2>
                <div class="relative mb-3">
                  <mini-line [data]="salesValues" class="block"></mini-line>
                </div>
                <div class="grid grid-cols-7 text-center text-[10px] text-muted-foreground">
                  <div *ngFor="let d of ds.salesHistory(); let i=index">{{d.day}}</div>
                </div>
              </div>
              <!-- Order Status Donut -->
              <div class="role-card p-5 flex flex-col items-center">
                <h2 class="font-heading font-semibold text-lg mb-4 w-full flex items-center justify-between">Order Status <span class="badge-soft badge-orange">Mix</span></h2>
                <mini-donut [data]="statusDonut"></mini-donut>
                <div class="mt-4 grid grid-cols-2 gap-2 w-full">
                  <div *ngFor="let s of statusDist" class="flex items-center gap-2 text-[10px]">
                    <span class="w-2.5 h-2.5 rounded-full" [ngClass]="legendColor(s.status)"></span>
                    <span class="flex-1 truncate">{{s.status}}</span>
                    <span class="font-semibold text-xs">{{s.count}}</span>
                  </div>
                </div>
              </div>
              <!-- Revenue Split Bar -->
              <div class="role-card p-5 flex flex-col" *ngIf="revenueBars.length">
                <h2 class="font-heading font-semibold text-lg mb-2">Revenue Categories</h2>
                <bar-chart [data]="revenueBars"></bar-chart>
              </div>
              <!-- Fulfillment Pie -->
              <div class="role-card p-5 flex flex-col" *ngIf="fulfillmentPie.length">
                <h2 class="font-heading font-semibold text-lg mb-2">Fulfillment Quality</h2>
                <pie-chart [data]="fulfillmentPie"></pie-chart>
              </div>
            </div>
            <!-- Right Column: Notifications + Performance -->
            <div class="space-y-8">
              <div class="role-card p-5">
                <h2 class="font-heading font-semibold text-lg mb-4">Notifications</h2>
                <ul class="space-y-3 max-h-60 overflow-auto pr-1">
                  <li *ngFor="let n of ds.notifications()" (click)="markRead(n.id)" class="p-3 rounded border border-transparent group cursor-pointer flex items-start gap-3 hover:bg-[hsla(var(--primary)/0.06)] transition relative" [class.opacity-60]="n.read">
                    <span class="w-2 h-2 rounded-full mt-1" [class.bg-primary]="!n.read" [class.bg-muted-foreground]="n.read"></span>
                    <div class="flex-1">
                      <p class="text-sm leading-snug">{{n.message}}</p>
                      <p class="text-[10px] text-muted-foreground mt-1">{{n.createdAt | date:'MMM d, HH:mm'}}</p>
                    </div>
                  </li>
                </ul>
              </div>
              <div class="role-card p-5">
                <h2 class="font-heading font-semibold text-lg mb-4">Agent Performance</h2>
                <ul class="space-y-4">
                  <li *ngFor="let a of ds.agents()" class="text-sm">
                    <div class="flex justify-between"><span class="font-medium">{{a.name}}</span><span class="text-xs text-muted-foreground">{{a.deliveries}} deliveries</span></div>
                    <div class="h-2 bg-[var(--rt-muted)] rounded mt-2 overflow-hidden">
                      <div class="h-full bg-[hsl(var(--primary))]" [style.width.%]="a.successRate*100"></div>
                    </div>
                    <div class="text-[10px] mt-1 text-muted-foreground">Success: {{(a.successRate*100)| number:'1.0-0'}}%</div>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <!-- Data Grids -->
          <div class="grid lg:grid-cols-2 gap-10">
            <div class="space-y-4">
              <h2 class="font-heading font-semibold text-xl">Recent Orders</h2>
              <div class="role-table-wrapper">
                <table class="role-table">
                  <thead>
                    <tr>
                      <th>ID</th><th>Customer</th><th>Total (₹)</th><th>Status</th><th>Placed</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr *ngFor="let o of ds.orders()">
                      <td class="font-mono text-[10px]">{{o.id}}</td>
                      <td>{{o.customerName}}</td>
                      <td>₹{{o.total}}</td>
                      <td><span class="badge-soft" [ngClass]="statusBadge(o.status)">{{o.status}}</span></td>
                      <td class="text-[10px] text-muted-foreground">{{o.placedAt | date:'MMM d, HH:mm'}}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            <div class="space-y-4">
              <h2 class="font-heading font-semibold text-xl">B2B Quotes</h2>
              <div class="role-table-wrapper">
                <table class="role-table">
                  <thead>
                    <tr>
                      <th>Company</th><th>Volume</th><th>Status</th><th>Submitted</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr *ngFor="let q of ds.b2bQuotes()">
                      <td>{{q.company}}</td>
                      <td class="font-mono text-[10px]">{{q.volume}}</td>
                      <td><span class="badge-soft" [ngClass]="quoteBadge(q.status)">{{q.status}}</span></td>
                      <td class="text-[10px] text-muted-foreground">{{q.submittedAt | date:'MMM d'}} </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div class="grid lg:grid-cols-2 gap-10">
            <div class="space-y-4">
              <h2 class="font-heading font-semibold text-xl">Customers</h2>
              <div class="role-table-wrapper max-h-80">
                <table class="role-table">
                  <thead>
                    <tr><th>Name</th><th>Orders</th><th>Spent (₹)</th><th>Points</th></tr>
                  </thead>
                  <tbody>
                    <tr *ngFor="let c of ds.customers()">
                      <td>{{c.name}}</td>
                      <td class="text-[10px] font-medium">{{c.totalOrders}}</td>
                      <td>₹{{c.totalSpent}}</td>
                      <td class="text-[10px]"><span class="badge-soft badge-lime">{{c.points}}</span></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            <div class="space-y-4">
              <h2 class="font-heading font-semibold text-xl">Support Tickets</h2>
              <div class="role-table-wrapper max-h-80">
                <table class="role-table">
                  <thead>
                    <tr><th>Subject</th><th>Status</th><th>Created</th></tr>
                  </thead>
                  <tbody>
                    <tr *ngFor="let t of ds.tickets()">
                      <td>{{t.subject}}</td>
                      <td><span class="badge-soft" [ngClass]="ticketBadge(t.status)">{{t.status}}</span></td>
                      <td class="text-[10px] text-muted-foreground">{{t.createdAt | date:'MMM d'}}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
  </div>
  `
})
export class AdminDashboardComponent {
  ds = inject(DataService);
  salesValues = this.ds.salesHistory().map(d=> d.total);
  statusDist = this.ds.orderStatusDistribution();
  statusDonut = this.statusDist.map(s => ({ label:s.status, value:s.count }));

  // Mock revenue and fulfillment data derived or placeholder until real categorization available
  revenueBars = [
    { label:'Juices', value: Math.round(this.ds.totalRevenue()*0.35) },
    { label:'Smoothies', value: Math.round(this.ds.totalRevenue()*0.28) },
    { label:'Bowls', value: Math.round(this.ds.totalRevenue()*0.2) },
    { label:'Shots', value: Math.round(this.ds.totalRevenue()*0.17) }
  ];
  fulfillmentPie = [
    { label:'On-Time', value: 72, color:'hsl(var(--primary))' },
    { label:'Slight Delay', value: 18, color:'hsl(var(--secondary))' },
    { label:'Delayed', value: 10, color:'hsl(var(--accent))' }
  ];

  stats = [
    { key:'customers', icon:'👥', label: 'Total Customers', value: this.ds.customers().length, trend: 4, spark: this.salesValues, desc:'Registered unique customers in system.' },
    { key:'activeOrders', icon:'🧾', label: 'Active Orders', value: this.ds.orders().filter(o=>o.status!=='Delivered').length, trend: -2, spark: this.salesValues.slice(-5), desc:'Orders not yet delivered.' },
    { key:'revenue', icon:'💰', label: 'Revenue (₹)', value: this.ds.totalRevenue(), trend: 6, spark: this.salesValues, desc:'Gross revenue (mock) last 7 days.' },
    { key:'tickets', icon:'🎫', label: 'Open Tickets', value: this.ds.openTickets(), trend: 1, desc:'Customer support tickets awaiting resolution.' }
  ];

  markRead(id:string){
    this.ds.markNotificationRead(id);
  }
  statusBadge(status:string){
    const map:any = { 'Pending':'badge-yellow', 'Preparing':'badge-orange', 'Out for Delivery':'badge-lime', 'Delivered':'badge-green' };
    return map[status] || 'badge-soft';
  }
  quoteBadge(status:string){
    const map:any = { 'New':'badge-yellow', 'Negotiating':'badge-orange', 'Closed':'badge-green' };
    return map[status] || 'badge-soft';
  }
  ticketBadge(status:string){
    const map:any = { 'Open':'badge-yellow', 'In Progress':'badge-orange', 'Resolved':'badge-green' };
    return map[status] || 'badge-soft';
  }
  legendColor(status:string){
    const map:any = { 'Pending':'bg-amber-500', 'Preparing':'bg-blue-500', 'Out for Delivery':'bg-purple-500', 'Delivered':'bg-green-500' };
    return map[status];
  }
}
