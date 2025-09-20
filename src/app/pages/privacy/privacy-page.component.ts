import { Component } from '@angular/core';
import { DatePipe } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-privacy-page',
  imports: [DatePipe],
  template: `
  <section class="py-20 container mx-auto px-4 max-w-4xl prose prose-invert">
    <h1 class="text-4xl font-heading font-bold mb-6">Privacy Policy</h1>
    <p class="text-muted-foreground mb-8">We respect your privacy. This page explains what we collect and how we use it.</p>

    <h2 class="font-heading text-2xl font-semibold mt-10">1. Information We Collect</h2>
    <p>Basic contact details (name, email, phone) and order-related information you voluntarily provide.</p>

    <h2 class="font-heading text-2xl font-semibold mt-10">2. Use of Information</h2>
    <ul class="list-disc pl-6">
      <li>Process and fulfill orders</li>
      <li>Respond to inquiries and support requests</li>
      <li>Send service or nutrition related updates (opt-in only)</li>
      <li>Improve product offerings and customer experience</li>
    </ul>

    <h2 class="font-heading text-2xl font-semibold mt-10">3. Data Sharing</h2>
    <p>We do not sell your data. Limited sharing only with payment or logistics partners required for order fulfillment.</p>

    <h2 class="font-heading text-2xl font-semibold mt-10">4. Data Retention</h2>
    <p>Stored only as long as needed for service continuity and legal compliance.</p>

    <h2 class="font-heading text-2xl font-semibold mt-10">5. Security</h2>
    <p>We apply industry-standard protection for stored data. No method is 100% secure, but we continuously improve safeguards.</p>

    <h2 class="font-heading text-2xl font-semibold mt-10">6. Your Choices</h2>
    <p>You can request data removal, update contact preferences, or opt-out of marketing at any time.</p>

    <h2 class="font-heading text-2xl font-semibold mt-10">7. Contact</h2>
  <p>Email: support&#64;ammasnutrition.example</p>

    <p class="mt-16 text-sm opacity-70">Last updated: {{ today | date:'longDate' }}</p>
  </section>
  `
})
export class PrivacyPageComponent { today = new Date(); }
