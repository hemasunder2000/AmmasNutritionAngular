import { Component, inject, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { NgIf } from '@angular/common';
import { ToastService } from '../../services/toast.service';

@Component({
  standalone: true,
  selector: 'app-contact-page',
  imports: [ReactiveFormsModule, NgIf],
  template: `
  <section class="py-20">
    <div class="container mx-auto px-4">
      <div class="text-center mb-12">
        <h1 class="text-4xl md:text-5xl font-heading font-bold text-foreground mb-4">Get in <span class="text-primary">Touch</span></h1>
        <p class="text-lg text-muted-foreground">We'd love to hear from you</p>
      </div>

      <div class="grid lg:grid-cols-2 gap-12">
        <!-- Form Card -->
        <div class="bg-card border rounded-xl shadow-sm p-8">
          <h2 class="text-2xl font-heading font-semibold text-foreground mb-6">Send us a Message</h2>
          <form [formGroup]="form" (ngSubmit)="submit()" class="space-y-6">
            <div class="grid md:grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium mb-1">Name *</label>
                <input formControlName="name" class="w-full px-4 py-2 rounded-md bg-background border" />
                <p *ngIf="f.name.touched && f.name.invalid" class="text-xs text-destructive mt-1">Name is required</p>
              </div>
              <div>
                <label class="block text-sm font-medium mb-1">Email *</label>
                <input formControlName="email" type="email" class="w-full px-4 py-2 rounded-md bg-background border" />
                <p *ngIf="f.email.touched && f.email.invalid" class="text-xs text-destructive mt-1">Valid email required</p>
              </div>
            </div>
            <div>
              <label class="block text-sm font-medium mb-1">Phone</label>
              <input formControlName="phone" type="tel" class="w-full px-4 py-2 rounded-md bg-background border" />
            </div>
            <div>
              <label class="block text-sm font-medium mb-1">Message *</label>
              <textarea formControlName="message" rows="5" class="w-full px-4 py-2 rounded-md bg-background border"></textarea>
              <p *ngIf="f.message.touched && f.message.invalid" class="text-xs text-destructive mt-1">Minimum 10 characters</p>
            </div>
            <div>
              <label class="block text-sm font-medium mb-1">Attachment (optional)</label>
              <input type="file" class="w-full text-sm" />
            </div>
            <button type="submit" [disabled]="form.invalid || loading()" class="w-full bg-primary text-primary-foreground font-semibold rounded-md py-3 disabled:opacity-50">{{ loading() ? 'Sending...' : 'Send Message' }}</button>
            <p *ngIf="success()" class="text-sm text-green-600 text-center">Message sent successfully!</p>
          </form>
        </div>

        <!-- Info Stack -->
        <div class="space-y-8">
          <!-- Contact Information -->
          <div class="bg-card border rounded-xl p-8">
            <h2 class="text-2xl font-heading font-semibold text-foreground mb-6">Contact Information</h2>
            <div class="space-y-6">
              <div class="flex items-start space-x-4">
                <div class="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white">📍</div>
                <div>
                  <h4 class="font-semibold mb-1">Address</h4>
                  <p class="text-muted-foreground text-sm leading-relaxed">123 Health Street, Nutrition District<br/>Fresh City, FC 560001</p>
                </div>
              </div>
              <div class="flex items-start space-x-4">
                <div class="w-12 h-12 bg-secondary rounded-full flex items-center justify-center text-white">📞</div>
                <div>
                  <h4 class="font-semibold mb-1">Phone</h4>
                  <p class="text-muted-foreground text-sm leading-relaxed">+91 98765 43210<br/>+91 87654 32109</p>
                </div>
              </div>
              <div class="flex items-start space-x-4">
                <div class="w-12 h-12 bg-accent rounded-full flex items-center justify-center text-white">✉️</div>
                <div>
                  <h4 class="font-semibold mb-1">Email</h4>
                  <p class="text-muted-foreground text-sm leading-relaxed">hello&#64;ammasnutrition.com<br/>orders&#64;ammasnutrition.com</p>
                </div>
              </div>
              <div class="flex items-start space-x-4">
                <div class="w-12 h-12 bg-muted rounded-full flex items-center justify-center text-muted-foreground">⏰</div>
                <div>
                  <h4 class="font-semibold mb-1">Hours</h4>
                  <p class="text-muted-foreground text-sm leading-relaxed">Mon-Sat: 7:00 AM - 9:00 PM<br/>Sunday: 8:00 AM - 8:00 PM</p>
                </div>
              </div>
            </div>
          </div>
          <!-- Map Placeholder -->
          <div class="bg-card border rounded-xl p-8">
            <h3 class="text-xl font-heading font-semibold mb-4">Find Us</h3>
            <div class="bg-muted rounded-lg h-48 flex items-center justify-center">
              <p class="text-muted-foreground text-sm">Interactive Map Coming Soon</p>
            </div>
          </div>
          <!-- Social Links -->
            <div class="bg-card border rounded-xl p-8">
              <h3 class="text-xl font-heading font-semibold mb-4">Follow Us</h3>
              <div class="flex space-x-4">
                <a href="#" class="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white hover:opacity-80 transition-opacity">f</a>
                <a href="#" class="w-12 h-12 bg-secondary rounded-full flex items-center justify-center text-white hover:opacity-80 transition-opacity">ig</a>
                <a href="#" class="w-12 h-12 bg-accent rounded-full flex items-center justify-center text-white hover:opacity-80 transition-opacity">x</a>
                <a href="#" class="w-12 h-12 bg-muted rounded-full flex items-center justify-center text-muted-foreground hover:opacity-80 transition-opacity">▶</a>
              </div>
            </div>
        </div>
      </div>
    </div>
  </section>
  `
})
export class ContactPageComponent {
  private fb = inject(FormBuilder);
  private toast = inject(ToastService);
  loading = signal(false);
  success = signal(false);
  form = this.fb.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    phone: [''],
    message: ['', [Validators.required, Validators.minLength(10)]]
  });
  get f(){ return this.form.controls; }
  submit(){
    if(this.form.invalid) return;
    this.loading.set(true); this.success.set(false);
    setTimeout(()=>{ this.loading.set(false); this.success.set(true); this.toast.success('Message Sent'); this.form.reset(); }, 900);
  }
}
