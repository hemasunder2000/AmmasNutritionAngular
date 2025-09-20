import { Component, signal, effect } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { NgFor, NgIf, NgClass } from '@angular/common';

interface AdminNavItem { label:string; icon:string; path:string; }

@Component({
  standalone:true,
  selector:'app-admin-layout',
  imports:[RouterOutlet, RouterLink, RouterLinkActive, NgFor, NgIf, NgClass],
  template:`
  <div class="role-theme-admin py-24" [class.dark-mode]="darkMode()">
    <div class="max-w-7xl mx-auto px-6">
      <div class="flex gap-8">
        <nav class="role-side-nav hidden lg:flex flex-col min-h-[600px] justify-between" [class.collapsed]="collapsed()">
          <div>
            <div class="flex items-center gap-2 mb-6 px-2" *ngIf="!collapsed(); else miniLogo">
              <img src="/assets/logo.png" alt="Amma's Nutrition" class="w-8 h-8 rounded-full bg-white border border-[var(--rt-border)] shadow-sm" />
              <span class="font-heading text-lg font-bold tracking-tight text-[hsl(var(--primary))]">Amma's Nutrition</span>
            </div>
            <ng-template #miniLogo>
              <div class="flex justify-center mb-6 pt-1">
                <img src="/assets/logo.png" alt="logo" class="w-8 h-8 rounded-xl bg-white border border-[var(--rt-border)] shadow" />
              </div>
            </ng-template>
            <div class="text-xs font-semibold px-2 pb-1 opacity-60 tracking-wide mt-2" *ngIf="!collapsed()">OVERVIEW</div>
            <div class="flex flex-col gap-1 mb-2">
              <a *ngFor="let item of overview" [routerLink]="item.path" routerLinkActive="active" class="role-side-link group" [routerLinkActiveOptions]="{exact:true}" [attr.title]="collapsed()? item.label : null">
                <span class="icon group-hover:scale-110 transition-transform">{{item.icon}}</span>
                <span class="truncate" *ngIf="!collapsed()">{{item.label}}</span>
              </a>
            </div>
            <div class="border-t border-[var(--rt-border)] my-2"></div>
            <div class="text-xs font-semibold px-2 pb-1 opacity-60 tracking-wide mt-2" *ngIf="!collapsed()">OPERATIONS</div>
            <div class="flex flex-col gap-1">
              <a *ngFor="let item of ops" [routerLink]="item.path" routerLinkActive="active" class="role-side-link group" [attr.title]="collapsed()? item.label : null">
                <span class="icon group-hover:scale-110 transition-transform">{{item.icon}}</span>
                <span class="truncate" *ngIf="!collapsed()">{{item.label}}</span>
              </a>
            </div>
          </div>
          <div class="mt-8 px-2 pb-2">
            <div *ngIf="!collapsed()" class="text-xs text-muted-foreground mb-1">Signed in as</div>
            <div *ngIf="!collapsed()" class="font-semibold text-[hsl(var(--primary))] text-sm">Admin</div>
            <div class="flex gap-2 mt-2" [class.flex-col]="collapsed()">
              <button (click)="toggleDark()" class="flex-1 py-1.5 rounded bg-[hsl(var(--primary)/0.12)] text-[hsl(var(--primary))] font-semibold text-xs hover:bg-[hsl(var(--primary)/0.18)] transition flex items-center justify-center gap-1" [attr.title]="collapsed()? (darkMode()? 'Light mode' : 'Dark mode') : null">
                <span>{{ darkMode()? '🌙' : '☀️' }}</span>
                <span *ngIf="!collapsed()">{{ darkMode()? 'Dark' : 'Light' }}</span>
              </button>
              <button (click)="toggleCollapse()" class="flex-1 py-1.5 rounded bg-[hsl(var(--secondary)/0.12)] text-[hsl(var(--secondary))] font-semibold text-xs hover:bg-[hsl(var(--secondary)/0.18)] transition flex items-center justify-center gap-1" [attr.title]="collapsed()? 'Expand sidebar' : 'Collapse sidebar'">
                <span>{{ collapsed()? '➡️' : '⬅️' }}</span>
                <span *ngIf="!collapsed()">{{ collapsed()? 'Expand' : 'Collapse' }}</span>
              </button>
            </div>
            <button class="mt-2 w-full py-1.5 rounded bg-[hsl(var(--accent)/0.15)] text-[hsl(var(--accent))] font-semibold text-xs hover:bg-[hsl(var(--accent)/0.20)] transition" [ngClass]="{'mt-4': collapsed()}">Logout</button>
          </div>
        </nav>
        <div class="flex-1 space-y-10">
          <router-outlet></router-outlet>
        </div>
      </div>
    </div>
  </div>
  `
})
export class AdminLayoutComponent {
  private LS_DARK = 'ammas_admin_dark_v1';
  private LS_COLLAPSE = 'ammas_admin_collapsed_v1';
  darkMode = signal(false);
  collapsed = signal(false);
  overview:AdminNavItem[] = [
    { label:'Dashboard', icon:'📊', path:'/admin' },
    { label:'Orders', icon:'🧾', path:'/admin/orders' },
    { label:'B2B', icon:'🏢', path:'/admin/b2b' },
    { label:'Users', icon:'👥', path:'/admin/users' },
    { label:'Loyalty', icon:'🎯', path:'/admin/loyalty' }
  ];
  ops:AdminNavItem[] = [
    { label:'Assignments', icon:'🛠', path:'/admin/assignments' },
    { label:'Agents', icon:'🧑‍💻', path:'/admin/agents' },
    { label:'Support', icon:'💬', path:'/admin/support' }
  ];
  constructor(){
    try {
      const d = localStorage.getItem(this.LS_DARK); if(d) this.darkMode.set(d==='1');
      const c = localStorage.getItem(this.LS_COLLAPSE); if(c) this.collapsed.set(c==='1');
    } catch {}
    effect(()=>{ localStorage.setItem(this.LS_DARK, this.darkMode() ? '1':'0'); });
    effect(()=>{ localStorage.setItem(this.LS_COLLAPSE, this.collapsed() ? '1':'0'); });
  }
  toggleDark(){ this.darkMode.update(v=> !v); }
  toggleCollapse(){ this.collapsed.update(v=> !v); }
}
