import { Component, inject, signal } from '@angular/core';
import { ProductsService } from '../../services/products.service';
import { Router } from '@angular/router';
import { NgFor, AsyncPipe, NgIf } from '@angular/common';
import { ProductCardComponent } from '../../components/product/product-card.component';
import { QuickViewModalComponent } from '../../components/product/quick-view-modal.component';
import { FormsModule } from '@angular/forms';

@Component({
  standalone: true,
  selector: 'app-home-page',
  imports: [NgFor, AsyncPipe, NgIf, ProductCardComponent, QuickViewModalComponent, FormsModule],
  template: `
  <!-- Hero Section -->
  <section class="min-h-screen flex items-center bg-gradient-to-br from-background via-background to-muted">
    <div class="container mx-auto px-4 py-20">
      <div class="grid md:grid-cols-2 gap-12 items-center">
        <div class="space-y-6">
          <h1 class="text-4xl md:text-6xl font-heading font-bold text-foreground leading-tight">
            Taste the <span class="text-primary">Goodness</span> of <br />
            <span class="text-secondary">Amma's Care</span>
          </h1>
          <p class="text-lg text-muted-foreground leading-relaxed">
            Fresh Juices, Smoothies & Fruit Bowls for a Healthier You.
            Made with love, served with care - just like Amma used to make.
          </p>
          <div class="flex flex-col sm:flex-row gap-4">
            <button (click)="goToMenu()" class="bg-primary text-primary-foreground px-8 py-4 rounded-lg font-semibold text-lg flex items-center justify-center gap-2 animate-pulse hover:opacity-90 transition">
              Order Now
              <span class="inline-block">➡️</span>
            </button>
            <button (click)="goToMenu()" class="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-4 rounded-lg font-semibold text-lg text-center transition-colors">
              View Menu
            </button>
          </div>
        </div>
        <div class="relative">
          <img
            src="assets/ammas-image1.png"
            alt="Amma's Nutrition Assorted Fresh Products"
            class="rounded-xl shadow-2xl w-full h-auto"/>
          <div class="absolute -bottom-6 -left-6 bg-card p-4 rounded-xl shadow-lg">
            <div class="flex items-center space-x-3">
              <div class="w-12 h-12 bg-secondary rounded-full flex items-center justify-center">
                <span class="text-white text-xl">❤️</span>
              </div>
              <div>
                <p class="font-semibold text-sm">100% Natural</p>
                <p class="text-xs text-muted-foreground">No Preservatives</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Brand Mission & KPIs (moved from login) -->
  <section class="relative py-24 overflow-hidden">
    <div class="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_70%_30%,rgba(0,0,0,0.05),transparent_60%)]"></div>
    <div class="container mx-auto px-4 relative">
      <div class="grid lg:grid-cols-2 gap-16 items-start">
        <div>
          <div class="flex items-center gap-4 mb-8">
            <img src="assets/logo.png" alt="Amma's Nutrition" class="h-14 w-14 rounded-xl shadow ring-2 ring-primary/20 bg-white" />
            <div>
              <h2 class="text-3xl md:text-4xl font-heading font-bold tracking-tight">Amma's Nutrition</h2>
              <p class="text-sm text-muted-foreground">Fresh. Honest. Functional Wellness.</p>
            </div>
          </div>
          <h3 class="text-4xl md:text-5xl font-black leading-tight mb-6">
            Fueling Everyday <span class="text-primary">Vitality</span>
          </h3>
          <p class="text-lg text-muted-foreground leading-relaxed max-w-xl">
            Our mission is to craft nutrient-dense juices & smoothies using responsibly sourced local produce.
            Empowering healthier lifestyles with authentic flavors, science-backed blends, and mindful sustainability.
          </p>
          <div class="mt-10 grid sm:grid-cols-3 gap-6">
            <div class="p-5 rounded-xl bg-card border shadow-sm relative overflow-hidden">
              <div class="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent"></div>
              <p class="text-3xl font-bold relative z-10">24</p>
              <p class="text-[11px] uppercase tracking-wide text-muted-foreground relative z-10">Active SKUs</p>
            </div>
            <div class="p-5 rounded-xl bg-card border shadow-sm relative overflow-hidden">
              <div class="absolute inset-0 bg-gradient-to-tr from-secondary/10 to-transparent"></div>
              <p class="text-3xl font-bold relative z-10">98%</p>
              <p class="text-[11px] uppercase tracking-wide text-muted-foreground relative z-10">Order Fulfillment</p>
            </div>
            <div class="p-5 rounded-xl bg-card border shadow-sm relative overflow-hidden">
              <div class="absolute inset-0 bg-gradient-to-tr from-accent/10 to-transparent"></div>
              <p class="text-3xl font-bold relative z-10">4.9</p>
              <p class="text-[11px] uppercase tracking-wide text-muted-foreground relative z-10">Avg. Rating</p>
            </div>
          </div>
        </div>
        <div class="grid gap-6 content-start">
          <div class="p-6 rounded-2xl bg-gradient-to-br from-primary/15 via-background to-background border border-border/50 backdrop-blur">
            <h4 class="font-heading font-semibold mb-2 text-primary">Why It Matters</h4>
            <p class="text-sm text-muted-foreground leading-relaxed">We believe nutrition should be accessible, transparent and rooted in tradition while embracing modern wellness science.</p>
          </div>
          <div class="p-6 rounded-2xl bg-card border flex flex-col gap-4 md:flex-row">
            <div class="flex-1">
              <h4 class="font-heading font-semibold mb-1">Sourcing Ethos</h4>
              <p class="text-sm text-muted-foreground">Local farms, seasonal rotation, minimal waste utilization.</p>
            </div>
            <div class="flex-1">
              <h4 class="font-heading font-semibold mb-1">Craft Integrity</h4>
              <p class="text-sm text-muted-foreground">Cold prep, nutrient retention focus, zero preservatives.</p>
            </div>
          </div>
          <div class="p-6 rounded-2xl bg-muted/50 border flex flex-col md:flex-row gap-6">
            <div class="flex-1 space-y-2">
              <h4 class="font-heading font-semibold">Sustainability</h4>
              <p class="text-sm text-muted-foreground">Compost integration pilot | Recyclable packaging | Supplier fairness.</p>
            </div>
            <div class="flex items-center md:items-end">
              <button (click)="goToMenu()" class="px-6 py-3 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90">Explore Menu</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Video Showcase Section -->
  <section class="relative py-24 bg-muted/40 overflow-hidden">
    <div class="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_30%_30%,rgba(0,0,0,0.08),transparent_60%)]"></div>
    <div class="container mx-auto px-4 relative">
      <div class="grid lg:grid-cols-2 gap-12 items-center">
        <div class="space-y-6">
          <h2 class="text-3xl md:text-4xl font-heading font-bold leading-tight">
            Experience Our <span class="text-primary">Freshness</span>
          </h2>
          <p class="text-muted-foreground text-lg leading-relaxed">
            A quick glimpse of the passion, purity and vibrant nutrition that powers Amma's Nutrition.
            Watch how we bring natural ingredients to life with care and consistency.
          </p>
          <ul class="space-y-3 text-sm">
            <li class="flex items-start gap-3"><span class="mt-0.5 text-primary">✔</span><span>Cold-pressed & blended with zero preservatives.</span></li>
            <li class="flex items-start gap-3"><span class="mt-0.5 text-primary">✔</span><span>Nutrient retention through mindful preparation.</span></li>
            <li class="flex items-start gap-3"><span class="mt-0.5 text-primary">✔</span><span>Sourced daily, served fresh, crafted with heart.</span></li>
          </ul>
          <div class="flex gap-4">
            <button (click)="toggleVideo(promoVideo)" class="px-6 py-3 rounded-md font-semibold text-sm flex items-center gap-2 transition bg-primary text-primary-foreground hover:opacity-90">
              <span *ngIf="playing(); else playLbl">⏸ Pause</span>
              <ng-template #playLbl>▶ Play</ng-template>
            </button>
            <button (click)="restartVideo(promoVideo)" class="px-6 py-3 rounded-md font-semibold text-sm bg-secondary text-white hover:opacity-90 transition">⟲ Restart</button>
          </div>
        </div>
        <div class="relative group rounded-2xl overflow-hidden shadow-2xl border border-border/60 backdrop-blur-sm bg-background/40">
          <div class="absolute inset-0 bg-gradient-to-tr from-primary/20 via-transparent to-secondary/20 opacity-40 pointer-events-none"></div>
          <video #promoVideo class="w-full h-full aspect-video object-cover" autoplay muted loop playsinline (click)="toggleVideo(promoVideo)">
            <source [attr.src]="videoSrc" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          <button (click)="toggleVideo(promoVideo)" class="absolute inset-0 m-auto h-16 w-16 flex items-center justify-center rounded-full bg-black/40 text-white text-2xl opacity-0 group-hover:opacity-100 transition focus:opacity-100" aria-label="Toggle video">
            <span *ngIf="!playing(); else pauseIcon">▶</span>
            <ng-template #pauseIcon>⏸</ng-template>
          </button>
          <div class="absolute bottom-3 right-3 bg-black/50 text-white text-xs px-3 py-1 rounded-full tracking-wide">Live Fresh</div>
        </div>
      </div>
    </div>
  </section>

  <!-- Amma's Story Section -->
  <section class="py-20 bg-card">
    <div class="container mx-auto px-4">
      <div class="grid md:grid-cols-2 gap-12 items-center">
        <div class="relative">
          <img
            src="assets/ammas-image2.png"
            alt="Amma's Nutrition Story Image"
            class="rounded-xl shadow-lg w-full h-auto"/>
          <div class="absolute top-4 right-4 bg-primary text-primary-foreground px-3 py-2 rounded-lg text-sm font-semibold">
            Made with ❤️
          </div>
        </div>
        <div class="space-y-6">
          <h2 class="text-3xl md:text-4xl font-heading font-bold text-foreground">
            The <span class="text-secondary">Amma's</span> Difference
          </h2>
          <p class="text-lg text-muted-foreground leading-relaxed">
            Every glass tells a story of care, nutrition, and love. Just like your Amma would carefully
            select the ripest fruits and blend them with patience, we carry forward that same tradition
            of wholesome goodness.
          </p>
          <div class="space-y-4">
            <div class="flex items-start space-x-3" *ngFor="let item of storyItems">
              <div class="w-8 h-8 bg-secondary rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <span class="text-white text-sm">✔️</span>
              </div>
              <div>
                <h4 class="font-semibold text-foreground">{{item.title}}</h4>
                <p class="text-muted-foreground">{{item.description}}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Featured Products Horizontal Scroll -->
  <section class="py-20 bg-background">
    <div class="container mx-auto px-4">
      <div class="text-center mb-12">
        <h2 class="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
          Featured <span class="text-primary">Products</span>
        </h2>
        <p class="text-lg text-muted-foreground">Discover our most loved creations</p>
      </div>
      <div class="overflow-x-auto scroll-container pb-4">
        <div class="flex space-x-6 w-max">
          <app-product-card *ngFor="let p of products$ | async" [product]="p" class="w-80 flex-shrink-0" />
        </div>
      </div>
    </div>
  </section>

  <!-- Why Choose Us -->
  <section class="py-20 bg-muted">
    <div class="container mx-auto px-4">
      <div class="text-center mb-12">
        <h2 class="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
          Why Choose <span class="text-secondary">Amma's Nutrition</span>
        </h2>
      </div>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-8">
        <div *ngFor="let item of chooseItems" class="text-center">
          <div class="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
            <span class="text-white text-2xl">{{item.icon}}</span>
          </div>
            <h3 class="font-heading font-semibold text-foreground mb-2">{{item.title}}</h3>
            <p class="text-sm text-muted-foreground">{{item.description}}</p>
        </div>
      </div>
    </div>
  </section>

  <!-- B2B Teaser Banner -->
  <section class="py-16 bg-accent">
    <div class="container mx-auto px-4">
      <div class="text-center text-accent-foreground max-w-2xl mx-auto">
        <h2 class="text-2xl md:text-3xl font-heading font-bold mb-4">Bulk Orders for Your Business?</h2>
        <p class="text-lg mb-6 opacity-90">Nourish your team, customers, or event guests with our fresh, healthy options</p>
        <form (submit)="onB2BEmailSubmit($event)" class="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
          <input [(ngModel)]="b2bEmail" name="b2bEmail" type="email" placeholder="Enter your business email" class="text-foreground bg-background border border-border rounded-md px-4 py-3 flex-1" />
          <button class="bg-primary text-primary-foreground hover:opacity-90 px-6 py-3 rounded-md font-semibold">Get Quote</button>
        </form>
      </div>
    </div>
  </section>

  <app-quick-view-modal />
  `
})
export class HomePageComponent {
  private productsService = inject(ProductsService);
  private router = inject(Router);
  // Use featured products stream for parity with React showcased section
  products$ = this.productsService.featured();
  b2bEmail = '';
  videoSrc = 'assets/ammas-video1.mp4';
  playing = signal(true);

  storyItems = [
    { title: 'Hand-picked Ingredients', description: 'Every fruit is carefully selected for maximum nutrition and taste.' },
    { title: 'Traditional Recipes', description: 'Time-tested combinations that nourish body and soul.' },
    { title: 'Made Fresh Daily', description: 'No compromises on freshness - prepared when you order.' }
  ];

  chooseItems = [
    { icon: '❤️', title: '100% Fresh', description: 'Made from the freshest fruits, sourced daily' },
    { icon: '🚫', title: 'No Added Sugar', description: 'Natural sweetness from fresh fruits only' },
    { icon: '🛡️', title: 'Hygiene Guaranteed', description: 'Strict cleanliness and safety protocols' },
    { icon: '🌱', title: 'Locally Sourced', description: 'Supporting local farmers and communities' }
  ];

  onB2BEmailSubmit(e: Event) {
    e.preventDefault();
    const email = this.b2bEmail.trim();
    this.router.navigate(['/b2b'], { queryParams: email ? { email } : undefined });
    this.b2bEmail = '';
  }

  goToMenu() {
    this.router.navigate(['/menu']);
  }
  toggleVideo(el: HTMLVideoElement){
    if(el.paused){ el.play(); this.playing.set(true); }
    else { el.pause(); this.playing.set(false); }
  }
  restartVideo(el: HTMLVideoElement){ el.currentTime = 0; el.play(); this.playing.set(true); }
}
