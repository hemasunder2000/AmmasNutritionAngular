import { Component, computed, inject } from '@angular/core';
import { ModalService } from '../../services/modal.service';
import { CurrencyPipe, NgFor, NgIf } from '@angular/common';
import { CartService } from '../../services/cart.service';

@Component({
  standalone: true,
  selector: 'app-quick-view-modal',
  imports: [NgIf, NgFor, CurrencyPipe],
  template: `
  <div *ngIf="open()" class="fixed inset-0 z-50 flex items-center justify-center">
    <div class="absolute inset-0 bg-black/50" (click)="close()"></div>
    <div class="relative bg-card text-card-foreground rounded-lg shadow-xl w-full max-w-2xl mx-4 p-6 overflow-y-auto max-h-[90vh]">
      <button (click)="close()" class="absolute top-3 right-3 text-muted-foreground hover:text-foreground">✖</button>
      <div class="grid md:grid-cols-2 gap-6">
        <div class="aspect-square bg-muted rounded-md flex items-center justify-center overflow-hidden">
          <img *ngIf="product()?.imageUrl" [src]="product()!.imageUrl" [alt]="product()!.name" class="w-full h-full object-cover" />
          <span *ngIf="!product()?.imageUrl" class="text-5xl">🥤</span>
        </div>
        <div>
          <h2 class="text-2xl font-heading font-semibold mb-2">{{product()?.name}}</h2>
          <p class="text-muted-foreground mb-4">{{product()?.description}}</p>
          <div class="flex items-center gap-1 mb-4">
            <ng-container *ngFor="let s of stars"> <span [class]="s <= (product()?.rating||0) ? 'text-primary' : 'text-muted-foreground'">★</span></ng-container>
            <span class="text-xs text-muted-foreground ml-2">{{product()?.rating || '4.5'}}/5</span>
          </div>
          <div class="flex items-center gap-4 mb-6">
            <span class="text-2xl font-bold text-primary">{{ product()?.price | currency:'INR':'symbol' }}</span>
            <div class="flex items-center gap-2">
              <button (click)="dec()" class="w-8 h-8 rounded bg-muted hover:bg-muted/80">-</button>
              <span>{{qty}}</span>
              <button (click)="inc()" class="w-8 h-8 rounded bg-muted hover:bg-muted/80">+</button>
            </div>
            <button (click)="add()" class="bg-primary text-primary-foreground px-4 py-2 rounded-md hover:opacity-90">Add to Cart</button>
          </div>
          <div class="space-y-4 text-sm">
            <div>
              <h4 class="font-semibold mb-2">Ingredients</h4>
              <div class="flex flex-wrap gap-2">
                <span *ngFor="let ing of product()?.ingredients" class="px-2 py-1 rounded-full bg-secondary text-secondary-foreground text-xs">{{ing}}</span>
              </div>
            </div>
            <div *ngIf="product()?.nutrition?.length">
              <h4 class="font-semibold mb-2">Nutritional Info</h4>
              <ul class="list-disc list-inside space-y-1">
                <li *ngFor="let n of product()?.nutrition">{{n}}</li>
              </ul>
            </div>
            <div *ngIf="product()?.benefits?.length">
              <h4 class="font-semibold mb-2">Benefits</h4>
              <ul class="list-disc list-inside space-y-1">
                <li *ngFor="let b of product()?.benefits">{{b}}</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  `
})
export class QuickViewModalComponent {
  private modal = inject(ModalService);
  private cart = inject(CartService);
  qty = 1;
  stars = [1,2,3,4,5];
  open = this.modal.quickViewOpen.asReadonly();
  product = this.modal.quickViewProduct.asReadonly();
  inc(){ this.qty++; }
  dec(){ if(this.qty>1) this.qty--; }
  add(){ const p = this.product(); if(p) { this.cart.add(p, this.qty); this.close(); } }
  close(){ this.modal.closeQuickView(); }
}
