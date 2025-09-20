import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { NgFor, NgIf } from '@angular/common';
import { CartService } from '../../services/cart.service';
import { LoyaltyService } from '../../services/loyalty.service';
import { AuthService } from '../../services/auth.service';

interface NavItem { name: string; href: string; }

@Component({
  standalone: true,
  selector: 'app-navigation',
  imports: [RouterLink, RouterLinkActive, NgFor, NgIf],
  template: `
  <nav class="fixed top-0 left-0 right-0 bg-background/95 backdrop-blur-sm shadow-sm z-50" id="debug-nav">
    <div class="container mx-auto px-4 py-4">
      <div class="flex items-center justify-between">
        <a routerLink="/" class="flex items-center space-x-3 group">
          <div class="w-12 h-12 rounded-full overflow-hidden ring-2 ring-primary/40 shadow-md bg-background flex items-center justify-center">
            <img src="assets/ammas-image1.png" alt="Amma's Nutrition Logo" class="w-full h-full object-cover group-hover:scale-105 transition-transform" loading="lazy" (error)="logoError = true" *ngIf="!logoError; else logoFallback" />
            <ng-template #logoFallback>
              <span class="text-lg">🥤</span>
            </ng-template>
          </div>
          <span class="font-heading font-semibold text-xl text-foreground tracking-tight group-hover:text-primary transition-colors">
            Amma's Nutrition
          </span>
        </a>
        <div class="hidden md:flex items-center space-x-6">
          <ng-container *ngFor="let item of navigation">
            <a *ngIf="item.show()" [routerLink]="item.href" routerLinkActive="text-primary" [routerLinkActiveOptions]="{ exact: item.href==='/' }" class="nav-item font-medium transition-colors text-foreground hover:text-primary">
              {{item.name}}
            </a>
          </ng-container>
        </div>
        <div class="flex items-center space-x-4">
            <div class="hidden md:flex items-center text-xs font-medium bg-secondary text-white px-3 py-1 rounded-full" *ngIf="points() > 0 && isCustomer()">
              ⭐ {{points()}} pts
            </div>
            <div class="hidden md:flex items-center text-xs font-medium bg-primary text-primary-foreground px-3 py-1 rounded-full" *ngIf="isAdmin()">Admin</div>
            <div class="hidden md:flex items-center text-xs font-medium bg-accent text-accent-foreground px-3 py-1 rounded-full" *ngIf="isAgent()">Agent</div>
            <button class="relative p-2" (click)="toggleCart()">
            <span class="sr-only">Cart</span>
            <span class="h-6 w-6 inline-block">🛒</span>
            <span *ngIf="cartCount() > 0" class="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center">{{cartCount()}}</span>
          </button>
          <button *ngIf="isLoggedIn()" (click)="logout()" class="hidden md:inline-flex text-xs font-medium px-3 py-1 rounded bg-destructive text-destructive-foreground hover:opacity-90">Logout</button>
          <button class="md:hidden p-2" (click)="toggleMobileMenu()">
            <span class="h-6 w-6 inline-block">{{ mobileOpen? '✖' : '☰' }}</span>
          </button>
        </div>
      </div>
      <div *ngIf="mobileOpen" class="md:hidden mt-4 pb-4 border-t border-border">
        <div class="flex flex-col space-y-3 pt-4">
          <ng-container *ngFor="let item of navigation">
            <a *ngIf="item.show()" (click)="closeMobile()" [routerLink]="item.href" routerLinkActive="text-primary" [routerLinkActiveOptions]="{ exact: item.href==='/' }" class="nav-item font-medium text-left transition-colors text-foreground hover:text-primary">
              {{item.name}}
            </a>
          </ng-container>
          <button *ngIf="isLoggedIn()" (click)="logout(); closeMobile()" class="text-left font-medium text-destructive hover:underline">Logout</button>
        </div>
      </div>
    </div>
  </nav>
  `
})
export class NavigationComponent {
  mobileOpen = false;
  logoError = false;
  private cart = inject(CartService);
  private loyalty = inject(LoyaltyService);
  // totalQuantity is already a computed read-only signal; no need for asReadonly()
  cartCount = this.cart.totalQuantity;
  points = this.loyalty.points;
  private auth = inject(AuthService);
  isLoggedIn = this.auth.isLoggedIn;
  isAdmin = this.auth.isAdmin;
  isAgent = this.auth.isAgent;
  isCustomer = this.auth.isCustomer;
  logout(){ this.auth.logout(); }
  navigation = [
    { name: 'Home', href: '/', show: () => true },
    { name: 'Menu', href: '/menu', show: () => true },
    { name: 'B2B', href: '/b2b', show: () => true },
    { name: 'Contact', href: '/contact', show: () => true },
    { name: 'Admin', href: '/admin', show: () => this.isAdmin() },
    { name: 'Agent', href: '/agent', show: () => this.isAgent() },
    { name: 'Account', href: '/account', show: () => this.isCustomer() },
    { name: 'Login', href: '/login', show: () => !this.isLoggedIn() }
  ];
  toggleMobileMenu(){ this.mobileOpen = !this.mobileOpen; }
  closeMobile(){ this.mobileOpen = false; }
  toggleCart(){ this.cart.toggle(); }
  onCartClick(){ this.toggleCart(); }

  constructor(){
    // Temporary debug log to confirm component instantiation and DOM presence
    console.log('[NavigationComponent] initialized');
    setTimeout(()=>{
      const el = document.getElementById('debug-nav');
      console.log('[NavigationComponent] nav element present?', !!el);
    },0);
  }
}
