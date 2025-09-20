import { Component, inject, signal } from '@angular/core';
import { CartService } from '../../services/cart.service';
import { NgFor, NgIf, CurrencyPipe, NgClass } from '@angular/common';
import { LoyaltyService } from '../../services/loyalty.service';
import { ToastService } from '../../services/toast.service';

@Component({
  standalone: true,
  selector: 'app-cart-sidebar',
  imports: [NgFor, NgIf, CurrencyPipe, NgClass],
  template: `
  <ng-container *ngIf="isOpen()">
    <div class="fixed inset-0 bg-black/50 z-40" (click)="toggle()"></div>
    <div class="fixed right-0 top-0 w-full max-w-md h-full bg-card shadow-2xl z-50 overflow-y-auto">
      <div class="p-6">
        <div class="flex items-center justify-between mb-6">
          <h3 class="text-xl font-heading font-semibold">Your Cart</h3>
          <button (click)="toggle()" class="text-2xl hover:text-primary transition-colors">✖</button>
        </div>
        <div *ngIf="items().length === 0; else hasItems" class="text-center py-12">
          <div class="h-16 w-16 text-muted-foreground mx-auto mb-4 text-6xl">🛍️</div>
          <p class="text-muted-foreground">Your cart is empty</p>
          <button (click)="toggle()" class="mt-4 bg-primary text-primary-foreground px-4 py-2 rounded-md font-semibold">Start Shopping</button>
        </div>
        <ng-template #hasItems>
          <div class="space-y-4 mb-6">
            <div *ngFor="let item of items()" class="flex items-center space-x-3 p-3 bg-muted rounded-lg">
              <div class="w-16 h-16 rounded-lg bg-accent/10 flex items-center justify-center overflow-hidden">
                <img *ngIf="item.image" [src]="item.image" [alt]="item.name" class="w-full h-full object-cover" />
                <span *ngIf="!item.image" class="text-xl">🥤</span>
              </div>
              <div class="flex-1">
                <h4 class="font-medium">{{item.name}}</h4>
                <p class="text-sm text-muted-foreground">{{item.price | currency:'INR':'symbol'}}</p>
              </div>
              <div class="flex items-center space-x-2">
                <button (click)="dec(item.id, item.quantity)" class="w-8 h-8 rounded-full bg-secondary text-white flex items-center justify-center hover:opacity-80">-</button>
                <span class="w-8 text-center">{{item.quantity}}</span>
                <button (click)="inc(item.id, item.quantity)" class="w-8 h-8 rounded-full bg-secondary text-white flex items-center justify-center hover:opacity-80">+</button>
              </div>
              <button (click)="remove(item.id)" class="text-destructive hover:text-destructive/80">✖</button>
            </div>
          </div>
          <div class="border-t border-border pt-4 space-y-4">
            <div class="flex justify-between items-center mb-4">
              <span class="text-lg font-semibold">Total:</span>
              <span class="text-xl font-bold text-primary">{{totalPrice() | currency:'INR':'symbol'}}</span>
            </div>
            <ng-container *ngIf="!checkoutMode(); else paymentBlock">
              <button (click)="beginCheckout()" class="w-full bg-green-600 text-white font-semibold py-3 rounded-md hover:bg-green-700 transition-colors">Place Order</button>
            </ng-container>
            <ng-template #paymentBlock>
              <div class="space-y-3">
                <p class="text-sm font-medium">Select Payment Method:</p>
                <div class="grid grid-cols-3 gap-2">
                  <button *ngFor="let m of paymentMethods" (click)="selectMethod(m.id)" [ngClass]="selectedMethod()===m.id ? 'bg-primary text-primary-foreground' : 'bg-muted text-foreground'" class="py-2 rounded-md text-xs font-semibold border border-border hover:opacity-90 transition-colors">{{m.label}}</button>
                </div>
                <div class="p-3 bg-muted rounded-md text-xs text-muted-foreground" *ngIf="selectedMethod()">
                  <span *ngIf="selectedMethod()==='cod'">Cash on Delivery - Pay when you receive your order.</span>
                  <span *ngIf="selectedMethod()==='upi'">UPI - Simulated instant payment.</span>
                  <span *ngIf="selectedMethod()==='net'">NetBanking - Simulated secure bank gateway.</span>
                </div>
                <button [disabled]="!selectedMethod()" (click)="confirmPayment()" class="w-full bg-primary disabled:opacity-40 disabled:cursor-not-allowed text-primary-foreground font-semibold py-3 rounded-md hover:opacity-90">Pay Now</button>
                <button type="button" (click)="cancelCheckout()" class="w-full text-xs underline text-muted-foreground hover:text-foreground">Cancel</button>
              </div>
            </ng-template>
            <p class="text-center text-[11px] text-muted-foreground">Earn loyalty points on every order.</p>
          </div>
        </ng-template>
      </div>
    </div>
  </ng-container>
  `
})
export class CartSidebarComponent {
  private cart = inject(CartService);
  private loyalty = inject(LoyaltyService);
  private toast = inject(ToastService);
  isOpen = this.cart.isOpen.asReadonly();
  items = this.cart.items;
  totalPrice = this.cart.totalPrice;
  checkoutMode = signal(false);
  selectedMethod = signal<string | null>(null);
  paymentMethods = [
    { id: 'cod', label: 'COD' },
    { id: 'upi', label: 'UPI' },
    { id: 'net', label: 'NetBanking' }
  ];
  toggle(){ this.cart.toggle(); }
  dec(id: number, qty: number){ this.cart.updateQuantity(id, qty - 1); }
  inc(id: number, qty: number){ this.cart.updateQuantity(id, qty + 1); }
  remove(id: number){ this.cart.remove(id); }
  beginCheckout(){ this.checkoutMode.set(true); }
  cancelCheckout(){ this.checkoutMode.set(false); this.selectedMethod.set(null); }
  selectMethod(id: string){ this.selectedMethod.set(id); }
  confirmPayment(){
    const method = this.selectedMethod();
    if(!method) return;
    const total = this.totalPrice();
    // Points: 1 point per ₹100 spent, minimum 1 point.
    const points = Math.max(1, Math.floor(total / 100));
    this.loyalty.add(points);
    this.toast.success(`Payment successful! Earned ${points} loyalty point${points>1?'s':''}.`);
    this.cart.clear();
    this.cancelCheckout();
    this.toggle();
  }
}
