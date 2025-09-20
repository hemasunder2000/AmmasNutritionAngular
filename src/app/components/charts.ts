import { Component, Input } from '@angular/core';

// Simple line chart component using inline SVG. Expects data array of numbers.
@Component({
  standalone:true,
  selector:'mini-line',
  template:`<svg [attr.viewBox]="'0 0 100 40'" class="w-full h-28">
    <defs>
      <linearGradient id="lineGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="hsl(var(--primary))" stop-opacity="0.35" />
        <stop offset="90%" stop-color="hsl(var(--primary))" stop-opacity="0" />
      </linearGradient>
    </defs>
    <path *ngIf="areaPath" [attr.d]="areaPath" fill="url(#lineGrad)" stroke="none" />
    <path *ngIf="linePath" [attr.d]="linePath" fill="none" stroke="hsl(var(--primary))" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
    <circle *ngIf="lastPoint" [attr.cx]="lastPoint.x" [attr.cy]="lastPoint.y" r="3" class="fill-primary" />
  </svg>`
})
export class MiniLineChartComponent {
  @Input() data: number[] = [];
  @Input() smooth = true;
  points: {x:number;y:number}[] = [];
  linePath = '';
  areaPath = '';
  lastPoint?: {x:number;y:number};
  ngOnChanges(){
    if(!this.data || !this.data.length){ this.points=[]; return; }
    const max = Math.max(...this.data);
    const min = Math.min(...this.data);
    const span = max - min || 1;
    const step = 100 / (this.data.length -1 || 1);
    this.points = this.data.map((v,i)=>({
      x: +(i*step).toFixed(2),
      y: +((1 - (v - min)/span) * 36 + 2).toFixed(2)
    }));
    this.lastPoint = this.points[this.points.length-1];
    if(this.smooth && this.points.length>2){
      this.linePath = this.buildSmoothPath(this.points);
    } else {
      this.linePath = 'M '+ this.points.map(p=>`${p.x},${p.y}`).join(' L ');
    }
    const baseY = 38;
    this.areaPath = this.linePath + ` L ${this.points[this.points.length-1].x},${baseY} L ${this.points[0].x},${baseY} Z`;
  }
  private buildSmoothPath(pts:{x:number;y:number}[]): string {
    let d = `M ${pts[0].x},${pts[0].y}`;
    for(let i=0;i<pts.length-1;i++){
      const p0 = pts[i];
      const p1 = pts[i+1];
      const cx = (p0.x + p1.x)/2;
      d += ` Q ${p0.x},${p0.y} ${cx},${(p0.y+p1.y)/2}`;
    }
    d += ` T ${pts[pts.length-1].x},${pts[pts.length-1].y}`;
    return d;
  }
}

// Simple donut chart expecting [{label, value, color?}]
@Component({
  standalone:true,
  selector:'mini-donut',
  template:`<div class="relative w-40 h-40">
    <svg viewBox="0 0 42 42" class="w-full h-full rotate-[-90deg]">
      <circle cx="21" cy="21" r="15.915" fill="none" stroke="hsl(var(--muted))" stroke-width="6" />
      <ng-container *ngFor="let seg of segments; let i = index">
        <circle cx="21" cy="21" r="15.915" fill="none" stroke-width="6"
          [attr.stroke]="seg.color || colors[i % colors.length]"
          [attr.stroke-dasharray]="seg.dash"
          [attr.stroke-dashoffset]="seg.offset" />
      </ng-container>
    </svg>
    <div class="absolute inset-0 flex items-center justify-center text-center text-xs leading-tight rotate-[90deg]">
      <div><div class="font-semibold">{{total}}</div><div class="text-muted-foreground">Orders</div></div>
    </div>
  </div>`
})
export class MiniDonutChartComponent {
  @Input() data: { label:string; value:number; color?:string }[] = [];
  colors = ['hsl(var(--primary))','hsl(var(--secondary))','#f59e0b','#10b981'];
  segments: { dash:string; offset:number; color?:string }[] = [];
  total = 0;
  ngOnChanges(){
    this.total = this.data.reduce((s,d)=> s + d.value,0) || 1;
    let cumulative = 0;
    this.segments = this.data.map(d => {
      const portion = d.value / this.total;
      const dash = `${(portion*100).toFixed(2)} ${((1-portion)*100).toFixed(2)}`;
      const offset = (100 - cumulative*100); // stroke-dashoffset works in percent of circumference
      cumulative += portion;
      return { dash, offset, color:d.color };
    });
  }
}

// Simple bar chart (horizontal or vertical) - vertical default
@Component({
  standalone:true,
  selector:'bar-chart',
  template:`<div class="w-full h-40 flex items-end gap-2" *ngIf="bars.length">
    <div *ngFor="let b of bars" class="flex-1 flex flex-col items-center gap-1">
      <div class="w-full rounded-t-md bg-gradient-to-t from-[hsla(var(--primary)/0.35)] to-[hsla(var(--primary)/0.9)] relative overflow-hidden" [style.height.%]="b.h">
        <span class="absolute inset-x-0 top-1 text-[9px] text-center font-medium text-white drop-shadow">{{b.value}}</span>
      </div>
      <div class="text-[10px] text-muted-foreground truncate w-full text-center">{{b.label}}</div>
    </div>
  </div>`
})
export class BarChartComponent {
  @Input() data: { label:string; value:number }[] = [];
  bars: { label:string; value:number; h:number }[] = [];
  ngOnChanges(){
    if(!this.data?.length){ this.bars=[]; return; }
    const max = Math.max(...this.data.map(d=>d.value));
    this.bars = this.data.map(d => ({ label:d.label, value:d.value, h: (d.value/max)*100 }));
  }
}

// Pie chart (SVG path segments)
@Component({
  standalone:true,
  selector:'pie-chart',
  template:`<svg viewBox="0 0 42 42" class="w-40 h-40">
    <ng-container *ngFor="let seg of segments">
      <circle cx="21" cy="21" r="15.915" fill="none" stroke-width="9"
        [attr.stroke]="seg.color" [attr.stroke-dasharray]="seg.dash" [attr.stroke-dashoffset]="seg.offset" />
    </ng-container>
    <text x="21" y="21" text-anchor="middle" dominant-baseline="middle" class="fill-[hsl(var(--foreground))] text-[6px] font-semibold">{{total}}</text>
  </svg>`
})
export class PieChartComponent {
  @Input() data: { label:string; value:number; color?:string }[] = [];
  palette = ['hsl(var(--primary))','hsl(var(--secondary))','hsl(var(--accent))','#16a34a','#f59e0b','#6366f1'];
  segments: { dash:string; offset:number; color:string }[] = [];
  total = 0;
  ngOnChanges(){
    this.total = this.data.reduce((s,d)=> s + d.value,0) || 1;
    let cumulative = 0;
    this.segments = this.data.map((d,i) => {
      const portion = d.value / this.total;
      const dash = `${(portion*100).toFixed(2)} ${((1-portion)*100).toFixed(2)}`;
      const offset = (100 - cumulative*100);
      cumulative += portion;
      return { dash, offset, color: d.color || this.palette[i % this.palette.length] };
    });
  }
}
