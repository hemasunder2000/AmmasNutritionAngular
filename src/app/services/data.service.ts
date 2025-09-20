import { Injectable, signal, computed } from '@angular/core';

export interface Customer { id: string; name: string; email: string; totalOrders: number; totalSpent: number; points: number; pointsHistory?: { id:string; delta:number; reason:string; createdAt:string }[]; }
export interface Order { id: string; customerId: string; customerName: string; total: number; status: 'Pending'|'Preparing'|'Out for Delivery'|'Delivered'; placedAt: string; paymentMethod: string; assignedAgentId?: string; }
export interface B2BQuote { id: string; company: string; email: string; volume: string; status: 'New'|'Negotiating'|'Closed'; submittedAt: string; }
export interface SupportTicket { id: string; customerId: string; subject: string; status: 'Open'|'In Progress'|'Resolved'; createdAt: string; }
export interface AgentPerformance { id: string; name: string; deliveries: number; successRate: number; active: boolean; }
export interface DashboardNotification { id: string; type: 'order'|'system'|'ticket'|'b2b'; message: string; createdAt: string; read: boolean; }

function daysAgo(d:number){ return new Date(Date.now()-d*86400000).toISOString(); }

@Injectable({ providedIn: 'root' })
export class DataService {
  customers = signal<Customer[]>([
    { id:'c1', name:'Arjun', email:'arjun@example.com', totalOrders:12, totalSpent: 4850, points: 660, pointsHistory:[{id:'ph1', delta:50, reason:'Referral Bonus', createdAt: daysAgo(2)},{id:'ph2', delta:20, reason:'Order o103', createdAt: daysAgo(1)}] },
    { id:'c2', name:'Meera', email:'meera@example.com', totalOrders:7, totalSpent: 3120, points: 340, pointsHistory:[{id:'ph3', delta:15, reason:'Order o102', createdAt: daysAgo(1)}] },
    { id:'c3', name:'Ravi', email:'ravi@example.com', totalOrders:4, totalSpent: 1210, points: 140, pointsHistory:[] },
    { id:'c4', name:'Latha', email:'latha@example.com', totalOrders:5, totalSpent: 1860, points: 220, pointsHistory:[] },
    { id:'c5', name:'Vijay', email:'vijay@example.com', totalOrders:9, totalSpent: 4020, points: 510, pointsHistory:[{id:'ph4', delta:30, reason:'Order o106', createdAt: daysAgo(4)}] },
  ]);
  orders = signal<Order[]>([
    { id:'o101', customerId:'c1', customerName:'Arjun', total:420, status:'Pending', placedAt: daysAgo(0), paymentMethod:'UPI' },
    { id:'o102', customerId:'c2', customerName:'Meera', total:680, status:'Preparing', placedAt: daysAgo(1), paymentMethod:'COD' },
    { id:'o103', customerId:'c1', customerName:'Arjun', total:250, status:'Out for Delivery', placedAt: daysAgo(1), paymentMethod:'NetBanking' },
    { id:'o104', customerId:'c3', customerName:'Ravi', total:540, status:'Delivered', placedAt: daysAgo(3), paymentMethod:'UPI' },
    { id:'o105', customerId:'c4', customerName:'Latha', total:360, status:'Delivered', placedAt: daysAgo(2), paymentMethod:'UPI' },
    { id:'o106', customerId:'c5', customerName:'Vijay', total:720, status:'Delivered', placedAt: daysAgo(4), paymentMethod:'UPI' },
    { id:'o107', customerId:'c5', customerName:'Vijay', total:510, status:'Pending', placedAt: daysAgo(0), paymentMethod:'COD' },
  ]);
  b2bQuotes = signal<B2BQuote[]>([
    { id:'b201', company:'FreshMart', email:'procure@freshmart.in', volume:'Weekly 50L', status:'New', submittedAt: daysAgo(2) },
    { id:'b202', company:'FitLife Gym', email:'manager@fitlife.in', volume:'Monthly 120L', status:'Negotiating', submittedAt: daysAgo(5) }
  ]);
  tickets = signal<SupportTicket[]>([
    { id:'t301', customerId:'c2', subject:'Order Delay', status:'Resolved', createdAt: daysAgo(4) },
    { id:'t302', customerId:'c1', subject:'Wrong Item', status:'In Progress', createdAt: daysAgo(1) }
  ]);

  // --- Analytics / Performance Mock Data ---
  agents = signal<AgentPerformance[]>([
    { id:'a1', name:'Agent Kumar', deliveries: 128, successRate: 0.96, active:true },
    { id:'a2', name:'Agent Priya', deliveries: 102, successRate: 0.92, active:true },
    { id:'a3', name:'Agent Sanjay', deliveries: 76, successRate: 0.89, active:false }
  ]);

  notifications = signal<DashboardNotification[]>([
    { id:'n1', type:'order', message:'2 new orders placed just now', createdAt: new Date().toISOString(), read:false },
    { id:'n2', type:'ticket', message:'New support ticket from Meera', createdAt: daysAgo(0), read:false },
    { id:'n3', type:'b2b', message:'B2B quote FitLife moved to Negotiating', createdAt: daysAgo(1), read:true },
    { id:'n4', type:'system', message:'Daily sales summary generated', createdAt: daysAgo(1), read:true }
  ]);

  // 7 day sales history (oldest -> newest). We'll mock using orders totals + some noise.
  salesHistory = computed(() => {
    // produce 7 entries, each with date label and total
    const results: { day: string; total: number }[] = [];
    for(let i=6;i>=0;i--){
      const date = new Date(Date.now()-i*86400000);
      // sum orders whose placedAt day matches
      const dayStr = date.toISOString().substring(0,10);
      const dayTotal = this.orders().filter(o => o.placedAt.startsWith(dayStr)).reduce((s,o)=> s + o.total, 0);
      // add a little base if zero to show chart continuity
      results.push({ day: date.toLocaleDateString(undefined,{ weekday:'short'}), total: dayTotal || Math.round(200 + Math.random()*200) });
    }
    return results;
  });

  orderStatusDistribution = computed(() => {
    const dist: Record<string, number> = { Pending:0, Preparing:0, 'Out for Delivery':0, Delivered:0 };
    this.orders().forEach(o => { dist[o.status]++; });
    return Object.entries(dist).map(([status,count])=> ({ status, count }));
  });

  totalRevenue = computed(() => this.orders().reduce((s,o)=> s + o.total, 0));
  openTickets = computed(() => this.tickets().filter(t=> t.status!=='Resolved').length);

  markNotificationRead(id:string){
    this.notifications.update(list => list.map(n => n.id===id ? { ...n, read:true } : n));
  }

  updateOrderStatus(id: string, status: Order['status']){
    this.orders.update(list => list.map(o => o.id===id? { ...o, status } : o));
  }
  assignOrder(id:string, agentId:string){
    this.orders.update(list => list.map(o => o.id===id? { ...o, assignedAgentId: agentId } : o));
  }
  unassignOrder(id:string){
    this.orders.update(list => list.map(o => o.id===id? ({...o, assignedAgentId: undefined}) : o));
  }
  addPoints(customerId:string, delta:number, reason:string){
    this.customers.update(list => list.map(c => c.id===customerId? {
      ...c,
      points: c.points + delta,
      pointsHistory: [{ id: crypto.randomUUID(), delta, reason, createdAt: new Date().toISOString() }, ...(c.pointsHistory||[])]
    }: c));
  }
  redeemPoints(customerId:string, delta:number, reason:string){
    this.addPoints(customerId, -Math.abs(delta), reason);
  }
  reorder(orderId:string){
    const src = this.orders().find(o=>o.id===orderId); if(!src) return;
    const newOrder: Order = { ...src, id: 'o'+Math.floor(100+Math.random()*900), status:'Pending', placedAt: new Date().toISOString(), assignedAgentId: undefined };
    this.orders.update(list => [newOrder, ...list]);
    this.notifications.update(n => [{ id: crypto.randomUUID(), type:'order', message:`Reorder placed (${newOrder.id})`, createdAt:new Date().toISOString(), read:false }, ...n]);
  }
  addSupportTicket(ticket: Omit<SupportTicket,'id'|'createdAt'|'status'>){
    const newTicket: SupportTicket = { id: crypto.randomUUID(), createdAt: new Date().toISOString(), status:'Open', ...ticket };
    this.tickets.update(t => [newTicket, ...t]);
  }
}
