import { Injectable, signal } from '@angular/core';

const STORAGE_KEY = 'loyalty_points_v1';

@Injectable({ providedIn: 'root' })
export class LoyaltyService {
  private _points = signal<number>(0);
  points = this._points.asReadonly();

  constructor(){
    const stored = localStorage.getItem(STORAGE_KEY);
    if(stored){
      const val = parseInt(stored,10);
      if(!isNaN(val)) this._points.set(val);
    }
  }

  private persist(){
    localStorage.setItem(STORAGE_KEY, String(this._points()));
  }

  add(amount: number){
    if(amount <= 0) return;
    this._points.update(p => { const next = p + amount; setTimeout(()=>this.persist()); return next; });
  }

  set(value: number){
    this._points.set(value);
    this.persist();
  }

  clear(){
    this._points.set(0);
    this.persist();
  }
}
