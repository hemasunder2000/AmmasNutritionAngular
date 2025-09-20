import { Component, signal, computed } from '@angular/core';
import { NgFor, NgIf, NgClass, DatePipe } from '@angular/common';

interface OrderItem { name: string; quantity: number; price: number; }
interface Order {
  id: string;
  status: 'placed' | 'preparing' | 'out_for_delivery' | 'delivered';
  total: number;
  deliveryAddress: string;
  phone: string;
  estimatedDelivery: Date;
  createdAt: Date;
  items: OrderItem[];
}
interface OrderStep { id: string; title: string; time: string; status: 'completed' | 'current' | 'pending'; }
interface OrderHistory { id: string; status: string; date: string; total: number; image: string; }

@Component({
  standalone: true,
  selector: 'app-order-tracking-page',
  imports: [NgFor, NgIf, NgClass, DatePipe],
  template: `
  <section class="pt-28 pb-20">
    <div class="container mx-auto px-4">
      <div class="max-w-5xl mx-auto">
        <!-- Hero Heading -->
        <div class="text-center mb-12">
          <h1 class="text-4xl md:text-5xl font-heading font-bold mb-4">Track Your <span class="text-primary">Order</span></h1>
          <p class="text-lg text-muted-foreground">Stay updated on your fresh nutrition delivery</p>
        </div>

        <!-- Order Status Card -->
        <div class="bg-card border rounded-xl mb-10">
          <div class="p-8">
            <div class="grid md:grid-cols-2 gap-8 mb-10">
              <!-- Order Summary -->
              <div>
                <h3 class="text-lg font-semibold mb-2">Order #{{order().id}}</h3>
                <p class="text-muted-foreground mb-4">Placed on {{order().createdAt | date:'mediumDate'}} at {{order().createdAt | date:'shortTime'}}</p>
                <div class="space-y-2">
                  <div *ngFor="let item of order().items; let i = index" class="flex justify-between text-sm">
                    <span class="text-muted-foreground">{{item.name}} x{{item.quantity}}</span>
                    <span class="font-semibold">₹{{item.price}}</span>
                  </div>
                  <div class="border-t border-border pt-3 mt-2">
                    <div class="flex justify-between font-semibold text-lg">
                      <span>Total</span>
                      <span class="text-primary">₹{{order().total}}</span>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Delivery Details -->
              <div>
                <h3 class="text-lg font-semibold mb-2">Delivery Details</h3>
                <div class="space-y-3 text-sm text-muted-foreground">
                  <p class="flex items-start"><span class="inline-block w-4 h-4 rounded-full bg-primary/80 mr-2 mt-0.5"></span>{{order().deliveryAddress}}</p>
                  <p class="flex items-start"><span class="inline-block w-4 h-4 rounded-full bg-secondary mr-2 mt-0.5"></span>Estimated: {{order().estimatedDelivery | date:'shortTime'}}</p>
                  <p class="flex items-start"><span class="inline-block w-4 h-4 rounded-full bg-accent mr-2 mt-0.5"></span>{{order().phone}}</p>
                </div>
                <div class="mt-5 p-3 bg-secondary/15 rounded-lg text-sm font-medium flex items-center">
                  <span class="inline-block w-3 h-3 rounded-full bg-secondary mr-2 animate-pulse"></span>
                  Out for Delivery - Arriving in ~15-20 minutes
                </div>
              </div>
            </div>

            <!-- Progress -->
            <div class="relative">
              <div class="flex items-center justify-between mb-3">
                <span class="text-sm font-medium">Order Progress</span>
                <span class="text-sm text-muted-foreground">{{progressPercent()}}% Complete</span>
              </div>
              <div class="w-full bg-border h-2 rounded-full mb-10 overflow-hidden">
                <div class="h-2 bg-secondary transition-all" [style.width.%]="progressPercent()"></div>
              </div>

              <!-- Steps -->
              <div class="grid grid-cols-4 gap-4">
                <div *ngFor="let step of steps(); let i = index" class="text-center">
                  <div class="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-2 text-xs font-semibold"
                       [ngClass]="{
                         'bg-secondary text-secondary-foreground': step.status === 'completed',
                         'bg-primary text-primary-foreground animate-pulse': step.status === 'current',
                         'bg-muted text-muted-foreground': step.status === 'pending'
                       }">{{ i+1 }}</div>
                  <h4 class="text-sm font-semibold" [ngClass]="{
                    'text-primary': step.status === 'current',
                    'text-foreground': step.status === 'completed',
                    'text-muted-foreground': step.status === 'pending'
                  }">{{step.title}}</h4>
                  <p class="text-xs text-muted-foreground mt-1">{{step.time}}</p>
                  <p class="text-xs mt-1" [ngClass]="{
                    'text-secondary': step.status === 'completed',
                    'text-primary': step.status === 'current',
                    'text-muted-foreground': step.status === 'pending'
                  }">
                    {{ step.status === 'completed' ? '✓ Completed' : step.status === 'current' ? '● In Progress' : '○ Pending' }}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Order History -->
        <div class="bg-card border rounded-xl">
          <div class="p-8">
            <h2 class="text-2xl font-heading font-semibold mb-6">Order History</h2>
            <div class="space-y-4">
              <div *ngFor="let h of history(); let i = index" class="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                <div class="flex items-center space-x-4">
                  <img [src]="h.image" alt="Prev order" class="w-12 h-12 rounded-lg object-cover" />
                  <div>
                    <h4 class="font-semibold" data-testid="order-history-id-{{i}}">Order #{{h.id}}</h4>
                    <p class="text-sm text-muted-foreground">{{h.date}}</p>
                  </div>
                </div>
                <div class="text-right">
                  <p class="font-semibold">₹{{h.total}}</p>
                  <span class="text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded-full">{{h.status}}</span>
                </div>
              </div>
            </div>
            <div class="text-center mt-6">
              <button class="text-primary hover:underline text-sm font-medium">View More Orders →</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  `
})
export class OrderTrackingPageComponent {
  order = signal<Order>({
    id: 'AMM-2025-0123',
    status: 'out_for_delivery',
    total: 647,
    deliveryAddress: '456 Green Lane, Health District',
    phone: '+91 98765 43210',
    estimatedDelivery: new Date(Date.now() + 30 * 60 * 1000),
    createdAt: new Date(Date.now() - 90 * 60 * 1000),
    items: [
      { name: 'Green Power Smoothie', quantity: 2, price: 398 },
      { name: 'Tropical Fruit Bowl', quantity: 1, price: 249 }
    ]
  });

  steps = signal<OrderStep[]>([
    { id: 'placed', title: 'Order Placed', time: '2:30 PM', status: 'completed' },
    { id: 'preparing', title: 'Preparing', time: '2:45 PM', status: 'completed' },
    { id: 'delivery', title: 'Out for Delivery', time: '3:30 PM', status: 'current' },
    { id: 'delivered', title: 'Delivered', time: '~4:00 PM', status: 'pending' }
  ]);

  history = signal<OrderHistory[]>([
    {
      id: 'AMM-2025-0122',
      date: 'September 12, 2025',
      total: 498,
      status: 'delivered',
      image: 'https://images.unsplash.com/photo-1610970881699-44a5587cabec?auto=format&fit=crop&w=60&h=60'
    },
    {
      id: 'AMM-2025-0121',
      date: 'September 10, 2025',
      total: 329,
      status: 'delivered',
      image: 'https://images.unsplash.com/photo-1511690743698-d9d85f2fbf38?auto=format&fit=crop&w=60&h=60'
    }
  ]);

  progressPercent = computed(() => {
    const arr = this.steps();
    const currentIndex = arr.findIndex((s: OrderStep) => s.status === 'current');
    const completed = arr.filter((s: OrderStep) => s.status === 'completed').length;
    // Completed steps + half credit for current for a smoother percentage
    const factor = completed + (currentIndex >= 0 ? 0.5 : 0);
    return Math.round((factor / arr.length) * 100);
  });
}
