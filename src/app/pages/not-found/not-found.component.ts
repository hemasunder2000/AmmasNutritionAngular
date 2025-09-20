import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  standalone: true,
  imports: [RouterLink],
  selector: 'app-not-found',
  template: `
  <div class="min-h-screen w-full flex items-center justify-center bg-muted/20 px-4">
    <div class="w-full max-w-md bg-card border rounded-xl p-6 shadow-sm">
      <div class="flex items-center mb-4 gap-2">
        <!-- Icon placeholder -->
        <div class="h-8 w-8 rounded-full bg-red-500/10 text-red-600 flex items-center justify-center font-bold">!</div>
        <h1 class="text-2xl font-bold">404 Page Not Found</h1>
      </div>
      <p class="mt-2 text-sm text-muted-foreground">Did you forget to add the page to the router?</p>
      <div class="mt-6">
        <a routerLink="/" class="inline-block bg-primary text-primary-foreground px-5 py-2.5 rounded-lg font-semibold hover:opacity-90 transition">Return Home</a>
      </div>
    </div>
  </div>
  `
})
export class NotFoundComponent {}
