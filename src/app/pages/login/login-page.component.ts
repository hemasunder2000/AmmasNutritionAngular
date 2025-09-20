import { Component, signal, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { NgIf, NgFor } from '@angular/common';
import { ToastService } from '../../services/toast.service';
import { AuthService } from '../../services/auth.service';

@Component({
  standalone: true,
  selector: 'app-login-page',
  imports: [ReactiveFormsModule, NgIf, NgFor],
  template: `
  <section class="py-24 relative">
    <div class="absolute inset-0 -z-10 bg-cover bg-center opacity-20" [style.backgroundImage]="'url(assets/ammas-image1.png)'" ></div>
    <div class="absolute inset-0 -z-10 bg-gradient-to-br from-background via-background/90 to-background"></div>
    <div class="container mx-auto px-4">
      <div *ngIf="loggedIn; else authBlock" class="max-w-md mx-auto">
        <div class="bg-card border rounded-xl p-8 shadow">
          <div class="text-center mb-8">
            <div class="w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 text-white text-3xl">👤</div>
            <h2 class="text-2xl font-heading font-bold mb-1">Welcome, {{userName()}}</h2>
            <p class="text-muted-foreground" *ngIf="points()>0">Wellness Points: <span class="font-semibold text-primary">{{points()}}</span></p>
          </div>
          <button (click)="logout()" class="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-md bg-destructive text-destructive-foreground text-sm font-medium hover:opacity-90 transition">
            🚪 Logout
          </button>
        </div>
      </div>
      <ng-template #authBlock>
        <div class="max-w-4xl mx-auto grid lg:grid-cols-2 bg-card/90 backdrop-blur-md rounded-xl shadow-2xl overflow-hidden border border-border/40">
          <div class="relative hidden lg:block bg-cover bg-center" [style.backgroundImage]="'url(assets/ammas-image1.png)'">
            <div class="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/40 to-transparent mix-blend-multiply"></div>
            <div class="absolute inset-0 flex items-end">
              <div class="text-white p-8">
                <div class="flex items-center gap-3 mb-4">
                  <img src="assets/logo.png" alt="logo" class="h-10 w-10 rounded-lg bg-white/10 backdrop-blur" />
                  <h3 class="text-2xl font-heading font-bold drop-shadow">Amma's Nutrition</h3>
                </div>
                <p class="opacity-90 text-sm max-w-xs drop-shadow">Wholesome Juices & Smoothies crafted with natural ingredients and care.</p>
              </div>
            </div>
          </div>
          <div class="p-8 lg:p-12">
            <div class="text-center mb-8">
              <h2 class="text-3xl font-heading font-bold mb-2">Welcome Back</h2>
              <p class="text-muted-foreground">Sign in to continue</p>
            </div>
            <form [formGroup]="loginForm" (ngSubmit)="submitLogin()" class="space-y-6">
              <div>
                <label class="block text-sm font-medium mb-1">Email</label>
                <input formControlName="email" type="email" class="w-full px-4 py-2 rounded-md bg-background border" />
                <p *ngIf="loginForm.controls.email.touched && loginForm.controls.email.invalid" class="text-xs text-destructive mt-1">Valid email required</p>
              </div>
              <div>
                <label class="block text-sm font-medium mb-1">Password</label>
                <input formControlName="password" type="password" class="w-full px-4 py-2 rounded-md bg-background border" />
                <p *ngIf="loginForm.controls.password.touched && loginForm.controls.password.invalid" class="text-xs text-destructive mt-1">Min 6 characters</p>
              </div>
              <div class="flex items-center justify-between text-xs">
                <label class="flex items-center gap-2 cursor-pointer select-none"><input type="checkbox" formControlName="remember" class="h-4 w-4" /> Remember me</label>
                <a href="#" class="text-primary hover:underline">Forgot password?</a>
              </div>
              <button type="submit" [disabled]="loginForm.invalid || loading()" class="w-full bg-primary text-primary-foreground font-semibold rounded-md py-3 disabled:opacity-50">{{ loading() ? 'Signing In...' : 'Sign In' }}</button>
            </form>
          </div>
        </div>
      </ng-template>
    </div>
  </section>
  `
})
export class LoginPageComponent {
  private fb = inject(FormBuilder);
  private toast = inject(ToastService);
  private auth = inject(AuthService);
  loading = signal(false);

  get loggedIn(){ return this.auth.isLoggedIn(); }
  get userName(){ return this.auth.user()?.name || 'User'; }
  get points(){ return this.auth.user()?.points || 0; }

  loginForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    remember: [false]
  });

  submitLogin(){
    if(this.loginForm.invalid) return;
    this.loading.set(true);
    setTimeout(()=>{
      this.loading.set(false);
      const ok = this.auth.login(
        this.loginForm.value.email as string,
        this.loginForm.value.password as string
      );
      if(ok) this.toast.success('Welcome '+ this.auth.user()?.name);
      else this.toast.error('Invalid credentials');
    }, 600);
  }

  logout(){ this.auth.logout(); this.toast.success('Logged out'); }
}
