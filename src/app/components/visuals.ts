import { Component, Input } from '@angular/core';

@Component({
  standalone:true,
  selector:'progress-ring',
  template:`<div class="relative w-28 h-28">
    <svg viewBox="0 0 42 42" class="w-full h-full rotate-[-90deg]">
      <circle cx="21" cy="21" r="18" stroke="hsl(var(--muted))" stroke-width="4" fill="none" />
      <circle cx="21" cy="21" r="18" stroke="hsl(var(--primary))" stroke-width="4" fill="none" stroke-linecap="round"
        [attr.stroke-dasharray]="dash" [attr.stroke-dashoffset]="offset" />
    </svg>
    <div class="absolute inset-0 flex flex-col items-center justify-center text-center">
      <div class="text-xs uppercase tracking-wide text-muted-foreground">{{label}}</div>
      <div class="text-lg font-semibold">{{value}}{{suffix}}</div>
    </div>
  </div>`
})
export class ProgressRingComponent {
  @Input() percent = 0; // 0..1
  @Input() label = '';
  @Input() value: string | number = '';
  @Input() suffix = '';
  dash = '0 100';
  offset = 100;
  ngOnChanges(){
    const p = Math.min(1, Math.max(0, this.percent));
    this.dash = `${(p*100).toFixed(2)} ${(100-p*100).toFixed(2)}`;
    this.offset = 0;
  }
}

@Component({
  standalone:true,
  selector:'status-stepper',
  template:`<div class="flex items-center gap-2 text-xs">
    <ng-container *ngFor="let s of steps; let i = index">
      <div class="flex items-center gap-2">
        <div class="w-6 h-6 rounded-full flex items-center justify-center font-medium border"
          [class.bg-primary]="i <= activeIndex" [class.text-primary-foreground]="i <= activeIndex" [class.border-primary]="i <= activeIndex"
          [class.bg-muted]="i>activeIndex" [class.text-muted-foreground]="i>activeIndex">{{i+1}}</div>
        <span [class.font-semibold]="i===activeIndex">{{s}}</span>
      </div>
      <div *ngIf="i < steps.length-1" class="flex-1 h-px bg-border mx-1 hidden md:block"></div>
    </ng-container>
  </div>`
})
export class StatusStepperComponent {
  @Input() steps: string[] = [];
  @Input() current = '';
  get activeIndex(){
    return this.steps.indexOf(this.current);
  }
}

@Component({
  standalone:true,
  selector:'points-timeline',
  template:`<ul class="space-y-4">
    <li *ngFor="let e of events" class="relative pl-6">
      <span class="absolute left-0 top-1.5 w-3 h-3 rounded-full bg-primary"></span>
      <div class="text-sm flex items-center justify-between">
        <span class="font-medium" [class.text-green-600]="e.delta>0" [class.text-red-600]="e.delta<0">{{e.delta>0? '+'+e.delta : e.delta}} pts</span>
        <span class="text-[10px] text-muted-foreground">{{e.createdAt | date:'MMM d, HH:mm'}}</span>
      </div>
      <div class="text-xs text-muted-foreground">{{e.reason}}</div>
    </li>
    <li *ngIf="!events?.length" class="text-sm text-muted-foreground">No point history yet.</li>
  </ul>`
})
export class PointsTimelineComponent { @Input() events: { delta:number; reason:string; createdAt:string }[] = []; }
