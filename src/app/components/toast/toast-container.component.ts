import { Component, inject } from '@angular/core';
import { NgFor } from '@angular/common';
import { ToastService } from '../../services/toast.service';

@Component({
  standalone: true,
  selector: 'app-toast-container',
  imports: [NgFor],
  template: `
  <div class="fixed top-4 right-4 z-[100] space-y-3 w-80">
    <div *ngFor="let t of toasts()" class="border rounded-lg p-4 shadow bg-card flex items-start gap-3 animate-fade-in" [class]="toastClass(t.type)">
      <div class="text-xl">
        <span *ngIf="t.type==='success'">✅</span>
        <span *ngIf="t.type==='error'">⚠️</span>
        <span *ngIf="t.type==='info'">ℹ️</span>
      </div>
      <div class="flex-1 text-sm leading-snug">
        {{t.message}}
      </div>
      <button (click)="dismiss(t.id)" class="text-muted-foreground hover:text-foreground text-xs">✖</button>
    </div>
  </div>
  `,
  styles: [`
    .animate-fade-in { animation: fadeIn .25s ease; }
    @keyframes fadeIn { from { opacity:0; transform: translateY(-4px);} to { opacity:1; transform: translateY(0);} }
  `]
})
export class ToastContainerComponent {
  private toast = inject(ToastService);
  toasts = this.toast.toasts;
  dismiss(id: string){ this.toast.dismiss(id); }
  toastClass(type: string){
    const base = 'border rounded-lg p-4 shadow flex items-start gap-3';
    switch(type){
      case 'success': return base + ' border-green-500 bg-green-50 text-green-800';
      case 'error': return base + ' border-red-500 bg-red-50 text-red-800';
      default: return base + ' border-blue-500 bg-blue-50 text-blue-800';
    }
  }
}
