import { Component, inject, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { NgIf, NgFor } from '@angular/common';
import { ToastService } from '../../services/toast.service';

@Component({
  standalone: true,
  selector: 'app-b2b-page',
  imports: [ReactiveFormsModule, NgIf, NgFor],
  template: `
  <section class="py-20">
    <div class="container mx-auto px-4">
      <!-- Hero -->
      <div class="text-center mb-16">
        <img src="https://images.unsplash.com/photo-1556155092-490a1ba16284?auto=format&fit=crop&w=1200&h=400" alt="Team enjoying healthy drinks" class="w-full h-64 object-cover rounded-xl mb-8" />
        <h1 class="text-4xl md:text-5xl font-heading font-bold text-foreground mb-4">Nourish Your <span class="text-primary">Community</span></h1>
        <p class="text-xl text-muted-foreground max-w-2xl mx-auto">Partner with Amma's Nutrition to bring fresh, healthy options to your workplace, events, and community spaces.</p>
      </div>

      <!-- Services -->
      <div class="grid md:grid-cols-3 gap-8 mb-16">
        <div *ngFor="let s of services" class="text-center bg-card border rounded-xl p-8 shadow-sm hover:shadow transition-shadow">
          <div class="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" [ngClass]="s.bg">
            <span class="text-white text-2xl">{{s.icon}}</span>
          </div>
          <h3 class="text-xl font-heading font-semibold text-foreground mb-3">{{s.title}}</h3>
          <p class="text-muted-foreground text-sm leading-relaxed">{{s.desc}}</p>
        </div>
      </div>

      <!-- Trusted By -->
      <div class="text-center mb-16">
        <h2 class="text-2xl font-heading font-semibold text-foreground mb-8">Trusted By</h2>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-8 opacity-70">
          <div *ngFor="let c of companies" class="bg-card border rounded-lg p-4 flex items-center justify-center font-bold text-primary text-xl">{{c}}</div>
        </div>
      </div>

      <!-- Form Card -->
      <div class="max-w-2xl mx-auto bg-card border rounded-xl shadow-lg">
        <div class="p-8">
          <h2 class="text-2xl font-heading font-bold text-foreground mb-6 text-center">Request a Quote</h2>
          <form [formGroup]="form" (ngSubmit)="submit()" class="space-y-6">
            <div class="grid md:grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium mb-1">Name *</label>
                <input formControlName="contactName" class="w-full px-4 py-2 rounded-md bg-background border" />
                <p class="text-xs text-destructive mt-1" *ngIf="f.contactName.touched && f.contactName.invalid">Name is required</p>
              </div>
              <div>
                <label class="block text-sm font-medium mb-1">Institution *</label>
                <input formControlName="companyName" class="w-full px-4 py-2 rounded-md bg-background border" />
                <p class="text-xs text-destructive mt-1" *ngIf="f.companyName.touched && f.companyName.invalid">Institution is required</p>
              </div>
            </div>

            <div class="grid md:grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium mb-1">Phone *</label>
                <input formControlName="phone" class="w-full px-4 py-2 rounded-md bg-background border" />
                <p class="text-xs text-destructive mt-1" *ngIf="f.phone.touched && f.phone.invalid">Phone required</p>
              </div>
              <div>
                <label class="block text-sm font-medium mb-1">Email *</label>
                <input formControlName="email" type="email" class="w-full px-4 py-2 rounded-md bg-background border" />
                <p class="text-xs text-destructive mt-1" *ngIf="f.email.touched && f.email.invalid">Valid email required</p>
              </div>
            </div>

            <div>
              <label class="block text-sm font-medium mb-1">Requirements</label>
              <textarea formControlName="message" rows="4" class="w-full px-4 py-2 rounded-md bg-background border" placeholder="Team size, frequency, preferences..."></textarea>
              <p class="text-xs text-destructive mt-1" *ngIf="f.message.touched && f.message.invalid">Minimum 10 characters</p>
            </div>

            <button type="submit" [disabled]="form.invalid || loading()" class="w-full bg-primary text-primary-foreground font-semibold rounded-md py-3 disabled:opacity-50">
              {{ loading() ? 'Submitting...' : 'Request a Quote' }}
            </button>
            <p *ngIf="success()" class="text-sm text-green-600 text-center">Inquiry submitted successfully!</p>
          </form>
        </div>
      </div>
    </div>
  </section>
  `
})
export class B2BPageComponent {
  private fb = inject(FormBuilder);
  private toast = inject(ToastService);
  loading = signal(false);
  success = signal(false);

  services = [
    { icon: '📅', title: 'Daily Supply', desc: 'Regular delivery of fresh juices and smoothies for your team', bg: 'bg-primary' },
    { icon: '👥', title: 'Event Orders', desc: 'Bulk catering for conferences and corporate events', bg: 'bg-secondary' },
    { icon: '🍽️', title: 'Custom Menus', desc: 'Tailored nutrition programs for wellness goals', bg: 'bg-accent' }
  ];
  companies = ['TechCorp','HealthFirst','EduCenter','WellnessHub'];

  form = this.fb.group({
    companyName: ['', Validators.required],
    contactName: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', Validators.required],
    message: ['', [Validators.required, Validators.minLength(10)]]
  });

  get f(){ return this.form.controls; }

  submit(){
    if(this.form.invalid) return;
    this.loading.set(true); this.success.set(false);
    setTimeout(()=>{
      this.loading.set(false);
      this.success.set(true);
      this.toast.success('Inquiry Submitted');
      this.form.reset();
    }, 900);
  }
}
