import { Component, inject, signal, computed } from '@angular/core';
import { ProductsService } from '../../services/products.service';
import { NgFor, AsyncPipe, NgIf, NgClass } from '@angular/common';
import { ProductCardComponent } from '../../components/product/product-card.component';
import { QuickViewModalComponent } from '../../components/product/quick-view-modal.component';
import { Product } from '../../models/product.model';

@Component({
  standalone: true,
  selector: 'app-menu-page',
  imports: [NgFor, AsyncPipe, NgIf, NgClass, ProductCardComponent, QuickViewModalComponent],
  template: `
  <section class="py-20">
    <div class="container mx-auto px-4">
      <div class="text-center mb-12">
        <h1 class="text-4xl md:text-5xl font-heading font-bold text-foreground mb-4">
          Our <span class="text-primary">Menu</span>
        </h1>
        <p class="text-lg text-muted-foreground">Fresh, nutritious, and delicious</p>
      </div>

      <!-- Category Filter -->
      <div class="flex flex-wrap justify-center gap-3 mb-12">
        <button *ngFor="let c of categories" (click)="selectCategory(c.id)" [attr.data-testid]="'filter-' + c.id"
          class="relative px-6 py-2 rounded-full text-sm font-semibold border backdrop-blur-sm transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 group"
          [ngClass]="selected() === c.id 
            ? 'bg-gradient-to-r from-primary to-primary/80 text-primary-foreground border-primary shadow-lg shadow-primary/30 scale-105'
            : 'bg-card/70 text-muted-foreground hover:text-foreground border-border hover:shadow-md hover:shadow-primary/10 hover:-translate-y-0.5 hover:bg-card/90'">
          <span class="relative z-10 flex items-center gap-1">
            {{c.name}}
            <span *ngIf="selected() === c.id" class="text-xs animate-pulse">•</span>
          </span>
          <span class="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-r from-primary/0 via-primary/5 to-primary/10"></span>
        </button>
      </div>

      <!-- Loading State -->
      <div *ngIf="loading()" class="min-h-[40vh] flex items-center justify-center">
        <div class="text-center">
          <div class="animate-spin rounded-full h-24 w-24 border-b-2 border-primary mx-auto"></div>
          <p class="mt-4 text-muted-foreground">Loading menu...</p>
        </div>
      </div>

      <!-- Product Grid -->
      <div *ngIf="!loading()">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <app-product-card *ngFor="let p of filtered()" [product]="p" />
        </div>
        <div *ngIf="filtered().length === 0" class="text-center py-12">
          <p class="text-muted-foreground text-lg">No products found in this category.</p>
        </div>
      </div>
    </div>
  </section>
  <app-quick-view-modal />
  `
})
export class MenuPageComponent {
  private productsService = inject(ProductsService);
  products = signal<Product[]>([]);
  loading = signal(true);
  selected = signal('all');
  categories = [
    { id: 'all', name: 'All' },
    { id: 'juices', name: 'Juices' },
    { id: 'smoothies', name: 'Smoothies' },
    { id: 'shots', name: 'Fruit Shots' },
    { id: 'bowls', name: 'Fruit Bowls' }
  ];

  constructor(){
  this.productsService.list().subscribe((list: Product[]) => { this.products.set(list); this.loading.set(false); });
  }

  filtered = computed(() => {
    const cat = this.selected();
    return cat === 'all' ? this.products() : this.products().filter((p: Product) => p.category === cat);
  });

  selectCategory(id: string){ this.selected.set(id); }
}
