import { Component, inject } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { NavigationComponent } from './components/navigation/navigation.component';
import { CartSidebarComponent } from './components/cart/cart-sidebar.component';
import { ToastContainerComponent } from './components/toast/toast-container.component';
import { ToastService } from './services/toast.service';

@Component({
  standalone: true,
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, NavigationComponent, CartSidebarComponent, ToastContainerComponent],
  template: `
    <div class="min-h-screen bg-background flex flex-col">
      <!-- Explicit closing tags ensure Angular renders the custom elements correctly -->
      <app-navigation></app-navigation>
      <main class="flex-1 pt-20">
        <router-outlet></router-outlet>
      </main>
      <app-cart-sidebar></app-cart-sidebar>
      <app-toast-container></app-toast-container>
      <footer class="bg-accent text-accent-foreground py-16 mt-12">
        <div class="container mx-auto px-4">
          <div class="grid md:grid-cols-4 gap-8">
            <div>
              <div class="flex items-center space-x-2 mb-4">
                <div class="w-10 h-10 bg-secondary rounded-full flex items-center justify-center">
                  <span class="text-white text-xl">🥤</span>
                </div>
                <span class="font-heading font-semibold text-xl">Amma's Nutrition</span>
              </div>
              <p class="opacity-80 text-sm mb-4">Fresh, healthy, and made with love. Nourishing communities one glass at a time.</p>
            </div>
            <div>
              <h4 class="font-semibold text-lg mb-4">Quick Links</h4>
              <ul class="space-y-2 text-sm opacity-80">
                <li><a routerLink="/menu" class="hover:text-primary transition-colors">Menu</a></li>
                <li><a routerLink="/b2b" class="hover:text-primary transition-colors">B2B Services</a></li>
                <li><a routerLink="/contact" class="hover:text-primary transition-colors">Contact Us</a></li>
              </ul>
            </div>
            <div>
              <h4 class="font-semibold text-lg mb-4">Customer Care</h4>
              <ul class="space-y-2 text-sm opacity-80">
                <li><a routerLink="/tracking" class="hover:text-primary transition-colors">Order Tracking</a></li>
                <li><a routerLink="/faq" class="hover:text-primary transition-colors cursor-pointer">FAQs</a></li>
                <li><a routerLink="/privacy" class="hover:text-primary transition-colors cursor-pointer">Privacy Policy</a></li>
              </ul>
            </div>
            <div>
              <h4 class="font-semibold text-lg mb-4">Newsletter</h4>
              <p class="text-sm opacity-80 mb-4">Stay updated with our latest offers and nutrition tips</p>
              <form class="space-y-3" (submit)="subscribe(newsEmail.value); newsEmail.value=''; $event.preventDefault();">
                <input #newsEmail type="email" required placeholder="Enter your email" class="w-full px-4 py-3 rounded-lg text-foreground bg-background/10 border border-accent-foreground/20 focus:bg-background focus:border-primary transition-colors" />
                <button type="submit" class="w-full bg-primary text-primary-foreground py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity">Subscribe</button>
              </form>
            </div>
          </div>
          <div class="border-t border-accent-foreground/20 mt-12 pt-8 text-center">
            <p class="text-sm opacity-80">© 2024 Amma's Nutrition. All rights reserved. Made with ❤️ for a healthier world.</p>
          </div>
        </div>
      </footer>
    </div>
  `
})
export class AppComponent {
  private toast = inject(ToastService);
  subscribe(email: string){
    if(!email) return;
    this.toast.success(`Subscribed successfully: ${email}`);
  }
}
