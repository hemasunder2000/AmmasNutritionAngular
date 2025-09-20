import { Component } from '@angular/core';
import { NgFor } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-faq-page',
  imports: [NgFor],
  template: `
  <section class="py-20 container mx-auto px-4">
    <div class="max-w-3xl mx-auto">
      <h1 class="text-4xl font-heading font-bold mb-6">Frequently Asked Questions</h1>
      <p class="text-muted-foreground mb-10">Answers to common questions about our juices, smoothies, and services.</p>
      <div class="space-y-6">
        <div *ngFor="let f of faqs" class="p-5 bg-card border rounded-lg shadow-sm hover:shadow-md transition-shadow">
          <h3 class="font-semibold mb-2 text-primary">{{f.q}}</h3>
          <p class="text-sm leading-relaxed text-foreground/80">{{f.a}}</p>
        </div>
      </div>
    </div>
  </section>
  `
})
export class FaqPageComponent {
  faqs = [
    { q: 'Are your juices 100% natural?', a: 'Yes. We never add artificial colors, flavors, or preservatives. Only fresh produce.' },
    { q: 'Do you add sugar to smoothies?', a: 'No refined sugar. Natural sweetness comes from fruits, dates, or honey (where noted).'},
    { q: 'How are fruit bowls prepared?', a: 'They are assembled fresh upon order to preserve texture and nutrition.'},
    { q: 'Do you deliver?', a: 'Local delivery is available in selected zones. We are expanding coverage soon.'},
    { q: 'What is a fruit shot?', a: 'A concentrated 60–90 ml nutrition boost (e.g. ginger, turmeric, immunity blends).'},
    { q: 'How should I store a juice?', a: 'Consume immediately for best nutrition. If needed, refrigerate and finish within 4 hours.'},
  ];
}
