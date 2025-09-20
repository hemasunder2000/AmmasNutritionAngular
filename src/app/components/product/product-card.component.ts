import { Component, Input, inject } from '@angular/core';
import { CurrencyPipe, NgIf, NgFor } from '@angular/common';
import { Product } from '../../models/product.model';
import { ModalService } from '../../services/modal.service';
import { CartService } from '../../services/cart.service';

@Component({
  standalone: true,
  selector: 'app-product-card',
  imports: [CurrencyPipe, NgIf, NgFor],
  template: `
  <div class="product-card bg-card rounded-lg border p-4 flex flex-col h-full">
    <div class="aspect-square bg-muted rounded-md mb-4 flex items-center justify-center overflow-hidden">
  <img *ngIf="product?.imageUrl" [src]="product.imageUrl" [alt]="product.name" (error)="onImgError($event)" class="w-full h-full object-cover" />
      <span *ngIf="!product?.imageUrl" class="text-4xl">🥤</span>
    </div>
    <h3 class="font-heading font-semibold text-lg mb-0">{{product?.name}}</h3>
    <p *ngIf="product?.tagline" class="text-xs text-primary/80 mb-1 tracking-wide uppercase">{{product?.tagline}}</p>
    <p class="text-sm text-muted-foreground line-clamp-2 mb-3">{{product?.description}}</p>
    <div class="flex flex-wrap gap-1 mb-3">
      <span *ngFor="let ing of (product?.ingredients || []).slice(0,3)" class="text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded-full">{{ing}}</span>
      <span *ngIf="(product?.ingredients?.length || 0) > 3" class="text-xs bg-muted px-2 py-1 rounded-full">+{{(product?.ingredients.length || 0)-3}}</span>
    </div>
    <div class="mt-auto flex items-center justify-between">
      <span class="font-semibold text-primary">{{product?.price | currency:'INR': 'symbol'}}</span>
      <div class="space-x-2">
        <button (click)="openQuickView()" class="text-sm bg-accent text-accent-foreground px-3 py-1 rounded-md hover:opacity-90">Quick View</button>
        <button (click)="addToCart()" class="text-sm bg-primary text-primary-foreground px-3 py-1 rounded-md hover:opacity-90">Add</button>
      </div>
    </div>
  </div>
  `
})
export class ProductCardComponent {
  @Input() product!: Product;
  private modal = inject(ModalService);
  private cart = inject(CartService);
  openQuickView(){ this.modal.openQuickView(this.product); }
  addToCart(){ this.cart.add(this.product, 1); }
  onImgError(ev: Event){
    const el = ev.target as HTMLImageElement;
    el.src = 'https://placehold.co/400x400?text=No+Image';
  }
}
