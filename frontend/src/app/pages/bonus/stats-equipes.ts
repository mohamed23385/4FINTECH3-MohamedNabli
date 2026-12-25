import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { EquipeService } from '../../services/equipe.service';

@Component({
  selector: 'app-stats-equipes',
  styleUrl: './bonus.css',
  template: `<div class="box"><h1>Statistiques des équipes</h1>
    <div class="card">Total : {{ equipes().length }} équipe(s)</div>
    @for (g of groups(); track g.title) {
      <div class="card"><h3>{{ g.title }}</h3>
        @for (r of g.rows; track r.name) {
          <div class="row"><span>{{ r.name }}</span><div class="bar" [style.width.px]="r.pct * 4"></div><b>{{ r.n }}</b></div>
        }
      </div>
    }</div>`
})
export class StatsEquipes {
  equipes = toSignal(inject(EquipeService).getAll(), { initialValue: [] });
  groups = computed(() => [
    { title: 'Par entreprise', rows: this.count(this.equipes().map(e => e.entreprise?.nom || 'Sans entreprise')) },
    { title: 'Par spécialité', rows: this.count(this.equipes().map(e => e.specialite || 'Non renseignée')) }
  ]);
  private count(values: string[]) {
    const m = new Map<string, number>();
    values.forEach(v => m.set(v, (m.get(v) ?? 0) + 1));
    return [...m].map(([name, n]) => ({ name, n, pct: Math.round(n * 100 / values.length) }));
  }
}
