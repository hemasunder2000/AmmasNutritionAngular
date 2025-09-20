import { Injectable, signal, computed, effect } from '@angular/core';
import { Product } from '../models/product.model';

export interface StoredCartItem { id: number; name: string; price: number; image?: string; quantity: number; }

const STORAGE_KEY = 'ammas_cart_v1';

@Injectable({ providedIn: 'root' })
export class CartService {
  private _items = signal<StoredCartItem[]>(this.load());
  isOpen = signal(false);

  items = this._items.asReadonly();
  totalQuantity = computed(() => this._items().reduce((s,i)=>s+i.quantity,0));
  totalPrice = computed(() => this._items().reduce((s,i)=>s+i.quantity*i.price,0));

  constructor(){
    effect(() => {
      const data = JSON.stringify(this._items());
      localStorage.setItem(STORAGE_KEY, data);
    });
  }

  private load(): StoredCartItem[]{
    try { const raw = localStorage.getItem(STORAGE_KEY); return raw? JSON.parse(raw): []; } catch { return []; }
  }

  toggle(){ this.isOpen.set(!this.isOpen()); }
  open(){ this.isOpen.set(true); }
  close(){ this.isOpen.set(false); }

  add(product: Product, qty = 1){
    this._items.update(list => {
      const idx = list.findIndex(i => i.id === product.id);
      if(idx>=0){
        const copy = [...list];
        copy[idx] = { ...copy[idx], quantity: copy[idx].quantity + qty };
        return copy;
      }
      return [...list, { id: product.id, name: product.name, price: product.price, image: product.imageUrl, quantity: qty }];
    });
  }

  updateQuantity(id: number, quantity: number){
    if(quantity <= 0) return this.remove(id);
    this._items.update(list => list.map(i => i.id === id ? { ...i, quantity } : i));
  }

  remove(id: number){
    this._items.update(list => list.filter(i => i.id !== id));
  }

  clear(){ this._items.set([]); }
}
