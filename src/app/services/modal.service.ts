import { Injectable, signal } from '@angular/core';
import { Product } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class ModalService {
  quickViewOpen = signal(false);
  quickViewProduct = signal<Product | null>(null);

  openQuickView(p: Product){
    this.quickViewProduct.set(p);
    this.quickViewOpen.set(true);
  }
  closeQuickView(){
    this.quickViewOpen.set(false);
    this.quickViewProduct.set(null);
  }
}
