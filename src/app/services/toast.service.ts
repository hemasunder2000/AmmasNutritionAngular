import { Injectable, signal } from '@angular/core';

export interface ToastOptions {
  id: string;
  type: 'success' | 'error' | 'info';
  message: string;
  duration: number;
}

@Injectable({ providedIn: 'root' })
export class ToastService {
  private _toasts = signal<ToastOptions[]>([]);
  toasts = this._toasts.asReadonly();

  private push(type: ToastOptions['type'], message: string, duration = 4000){
    const id = crypto.randomUUID();
    const toast: ToastOptions = { id, type, message, duration };
    this._toasts.update(list => [...list, toast]);
    setTimeout(() => this.dismiss(id), duration);
  }

  success(msg: string, duration?: number){ this.push('success', msg, duration); }
  error(msg: string, duration?: number){ this.push('error', msg, duration); }
  info(msg: string, duration?: number){ this.push('info', msg, duration); }

  dismiss(id: string){
    this._toasts.update(list => list.filter(t => t.id !== id));
  }
  clear(){ this._toasts.set([]); }
}
