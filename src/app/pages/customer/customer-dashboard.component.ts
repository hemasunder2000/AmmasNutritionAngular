import { Component, inject, signal } from '@angular/core';
import { NgFor, NgIf, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { DataService } from '../../services/data.service';
import { ToastService } from '../../services/toast.service';
import { ProgressRingComponent, PointsTimelineComponent, StatusStepperComponent } from '../../components/visuals';

@Component({
  standalone: true,
  selector: 'app-customer-dashboard',
  imports: [NgFor, NgIf, DatePipe, FormsModule, ProgressRingComponent, PointsTimelineComponent, StatusStepperComponent],
  template: `
  <section class="pt-28 pb-24 container mx-auto px-4 space-y-14">
    <header class="grid lg:grid-cols-3 gap-8 items-stretch">
      <div class="space-y-2">
        <h1 class="text-3xl font-heading font-bold tracking-tight">My Wellness Hub</h1>
        <p class="text-muted-foreground max-w-sm">Review orders, earn & redeem loyalty points, and manage your support interactions.</p>
        <div class="flex gap-3 mt-4">
          <button (click)="redeem()" class="px-4 py-2 rounded-md bg-secondary text-secondary-foreground text-sm font-medium">Redeem 100 pts</button>
          <button (click)="copyReferral()" class="px-4 py-2 rounded-md bg-primary text-primary-foreground text-sm font-medium">Copy Referral</button>
        </div>
      </div>
      <div class="flex items-center justify-center">
        <progress-ring [percent]="progressPercent" label="Points" [value]="user()?.points || 0"></progress-ring>
      </div>
      <div class="bg-card border rounded-xl p-6 flex flex-col justify-between shadow-sm relative overflow-hidden">
        <div class="absolute inset-0 opacity-[0.04] pointer-events-none bg-gradient-to-br from-primary to-secondary"></div>
        <div>
          <h2 class="font-heading font-semibold text-lg mb-2">Referral Rewards</h2>
          <p class="text-xs text-muted-foreground mb-4">Share your code & earn bonus points when a friend places their first order.</p>
          <div class="flex items-center gap-2 bg-muted px-3 py-2 rounded">
            <code class="font-mono text-sm">{{user()?.referralCode}}</code>
            <button (click)="copyReferral()" class="text-xs ml-auto px-2 py-1 rounded bg-primary text-primary-foreground">Copy</button>
          </div>
        </div>
        <div class="mt-4 text-[10px] text-muted-foreground">Next reward at 1000 pts</div>
      </div>
    </header>

    <div class="grid xl:grid-cols-3 gap-12">
      <div class="space-y-10 xl:col-span-2">
        <section class="space-y-5">
          <div class="flex items-center justify-between">
            <h2 class="font-heading font-semibold text-xl">Orders</h2>
            <span class="text-xs text-muted-foreground">{{orders().length}} total</span>
          </div>
          <div class="space-y-4" *ngIf="orders().length; else noOrders">
            <div *ngFor="let o of orders()" class="border rounded-xl p-5 bg-card shadow-sm hover:shadow transition relative overflow-hidden group">
              <div class="absolute inset-0 opacity-0 group-hover:opacity-5 bg-gradient-to-r from-primary to-secondary pointer-events-none transition"></div>
              <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                <div class="space-y-1">
                  <h3 class="font-semibold tracking-tight">Order {{o.id}}</h3>
                  <div class="flex gap-4 text-xs text-muted-foreground">
                    <span>₹{{o.total}}</span>
                    <span>{{o.placedAt | date:'MMM d, HH:mm'}}</span>
                  </div>
                </div>
                <div class="flex items-center gap-3">
                  <status-stepper [steps]="steps" [current]="o.status"></status-stepper>
                  <span class="text-[10px] px-2 py-1 rounded-full font-medium" [ngClass]="statusBadge(o.status)">{{o.status}}</span>
                </div>
              </div>
              <div class="flex gap-3 mt-4">
                <button (click)="reorder(o.id)" class="px-3 py-1.5 rounded-md text-xs bg-secondary text-secondary-foreground">Reorder</button>
              </div>
            </div>
          </div>
          <ng-template #noOrders>
            <div class="p-6 border rounded-lg bg-card text-sm text-muted-foreground">No orders yet. Start exploring our <a routerLink="/menu" class="text-primary underline">menu</a>.</div>
          </ng-template>
        </section>
        <section class="space-y-5">
          <h2 class="font-heading font-semibold text-xl">Support</h2>
            <form (submit)="submitTicket($event)" class="bg-card border rounded-xl p-6 space-y-5 shadow-sm">
              <div class="grid gap-4 md:grid-cols-2">
                <div class="md:col-span-2">
                  <label class="block text-xs font-medium mb-1 uppercase tracking-wide">Subject</label>
                  <input [(ngModel)]="ticketSubject" name="ticketSubject" class="w-full px-4 py-2.5 rounded-md bg-background border focus:outline-none focus:ring-2 focus:ring-primary/50" />
                </div>
                <div class="md:col-span-2">
                  <label class="block text-xs font-medium mb-1 uppercase tracking-wide">Message</label>
                  <textarea [(ngModel)]="ticketMessage" name="ticketMessage" rows="4" class="w-full px-4 py-2.5 rounded-md bg-background border focus:outline-none focus:ring-2 focus:ring-primary/50"></textarea>
                </div>
              </div>
              <div class="flex justify-end">
                <button class="bg-primary text-primary-foreground px-6 py-2.5 rounded-md text-sm font-medium">Submit Ticket</button>
              </div>
            </form>
        </section>
      </div>
      <div class="space-y-10">
        <section class="bg-card border rounded-xl p-6 shadow-sm">
          <h2 class="font-heading font-semibold text-lg mb-4">Points History</h2>
          <points-timeline [events]="pointsHistory"></points-timeline>
        </section>
        <section class="bg-card border rounded-xl p-6 shadow-sm">
          <h2 class="font-heading font-semibold text-lg mb-4">Latest Support Tickets</h2>
          <div *ngFor="let t of myTickets()" class="text-xs border-b last:border-none py-2">
            <div class="flex items-center justify-between">
              <span class="font-medium">{{t.subject}}</span>
              <span class="px-2 py-0.5 rounded bg-secondary text-white">{{t.status}}</span>
            </div>
            <p class="text-muted-foreground">{{t.createdAt | date:'MMM d'}}</p>
          </div>
        </section>
        <section class="bg-card border rounded-xl p-6 shadow-sm">
          <h2 class="font-heading font-semibold text-lg mb-4">Recommended</h2>
          <div class="flex gap-3 overflow-x-auto no-scrollbar pb-2">
            <div *ngFor="let p of recommended" class="min-w-[140px] border rounded-lg p-3 bg-background flex flex-col gap-2">
              <div class="aspect-square rounded bg-muted"></div>
              <p class="text-xs font-medium truncate">{{p.name}}</p>
              <span class="text-[10px] text-muted-foreground">₹{{p.price}}</span>
            </div>
          </div>
        </section>
      </div>
    </div>
  </section>
  `
})
export class CustomerDashboardComponent {
  auth = inject(AuthService);
  ds = inject(DataService);
  toast = inject(ToastService);
  user = this.auth.user;
  ticketSubject = '';
  ticketMessage = '';

  orders = signal(()=> this.ds.orders().filter(o=> o.customerId === this.matchCustomerId()));
  myTickets = signal(()=> this.ds.tickets().filter(t=> t.customerId === this.matchCustomerId()));
  steps = ['Pending','Preparing','Out for Delivery','Delivered'];
  pointsHistory = signal(()=> (this.currentCustomer()?.pointsHistory||[]) );
  recommended = [
    { name:'Green Detox Juice', price:180 },
    { name:'Berry Blast Smoothie', price:220 },
    { name:'Protein Power Bowl', price:260 },
    { name:'Mango Turmeric Shot', price:90 }
  ];
  get progressPercent(){
    const pts = this.user()?.points || 0; return Math.min(pts/1000,1);
  }

  private matchCustomerId(){
    // naive mapping via email -> choose existing or none
    const email = this.user()?.email;
    const found = this.ds.customers().find(c=> c.email===email);
    return found? found.id : 'unknown';
  }

  submitTicket(e: Event){
    e.preventDefault();
    if(!this.ticketSubject.trim()) return;
    this.ds.addSupportTicket({ customerId: this.matchCustomerId(), subject: this.ticketSubject.trim() });
    this.toast.success('Support ticket submitted');
    this.ticketSubject='';
    this.ticketMessage='';
  }
  copyReferral(){
    const code = this.user()?.referralCode; if(!code) return;
    navigator.clipboard.writeText(code);
    this.toast.success('Referral code copied');
  }
  currentCustomer(){
    const email = this.user()?.email; return this.ds.customers().find(c=> c.email===email);
  }
  reorder(id:string){
    this.ds.reorder(id);
    this.toast.success('Reorder placed');
  }
  redeem(){
    const cust = this.currentCustomer(); if(!cust) return;
    if(cust.points < 100){
      this.toast.error('Need 100 points to redeem');
      return;
    }
    this.ds.redeemPoints(cust.id,100,'Reward Redemption');
    this.toast.success('100 points redeemed');
  }
  statusBadge(status:string){
    const map:any = {
      'Pending':'bg-amber-100 text-amber-700',
      'Preparing':'bg-blue-100 text-blue-700',
      'Out for Delivery':'bg-purple-100 text-purple-700',
      'Delivered':'bg-green-100 text-green-700'
    }; return map[status] + ' shadow-sm';
  }
}
