import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ProjetDetailleService } from '../../services/projet-detaille.service';

@Component({
  selector: 'app-budget',
  styleUrl: './bonus.css',
  template: `<div class="box"><h1>Analyse du budget</h1>
    <div class="card">Total : {{ total() }} DT. Moyenne : {{ average() }} DT.</div>
    <div class="row"><span>Budget maximum (DT)</span><input #l type="number" (input)="limit.set(+l.value)"></div>
    @if (limit() > 0) {
      <div class="card">{{ total() > limit() ? 'Dépassement de ' + (total() - limit()) + ' DT' : 'Reste ' + (limit() - total()) + ' DT' }}</div>
    }
    <div class="card"><h3>Coût par technologie</h3>
      @for (r of byTech(); track r.name) {
        <div class="row"><span>{{ r.name }}</span><div class="bar" [style.width.px]="r.pct * 4"></div><b>{{ r.cost }} DT</b></div>
      }
    </div></div>`
})
export class Budget {
  private details = toSignal(inject(ProjetDetailleService).getAll(), { initialValue: [] });
  limit = signal(0);
  total = computed(() => this.details().reduce((s, d) => s + (d.coutProvisoire || 0), 0));
  average = computed(() => this.details().length ? Math.round(this.total() / this.details().length) : 0);
  byTech = computed(() => {
    const m = new Map<string, number>();
    this.details().forEach(d => m.set(d.technologie || 'Autre', (m.get(d.technologie || 'Autre') ?? 0) + (d.coutProvisoire || 0)));
    return [...m].map(([name, cost]) => ({ name, cost, pct: this.total() ? Math.round(cost * 100 / this.total()) : 0 }))
      .sort((a, b) => b.cost - a.cost);
  });
}
