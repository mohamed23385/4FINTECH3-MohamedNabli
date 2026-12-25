import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ProjetService } from '../../services/projet.service';

@Component({
  selector: 'app-recherche-projets',
  styleUrl: './bonus.css',
  template: `<div class="box"><h1>Recherche et export des projets</h1>
    <div class="row">
      <input #s placeholder="Rechercher un sujet" (input)="term.set(s.value)">
      <button class="btn btn-primary" (click)="exportCsv()">Exporter en CSV</button>
    </div>
    @for (p of results(); track p.id) { <div class="card">{{ p.sujet }}</div> }
    @empty { <div class="card">Aucun projet trouvé.</div> }</div>`
})
export class RechercheProjets {
  private projets = toSignal(inject(ProjetService).getAll(), { initialValue: [] });
  term = signal('');
  results = computed(() => this.projets()
    .filter(p => (p.sujet ?? '').toLowerCase().includes(this.term().toLowerCase()))
    .sort((a, b) => (a.sujet ?? '').localeCompare(b.sujet ?? '')));

  exportCsv() {
    const lines = ['id;sujet', ...this.results().map(p => `${p.id};"${(p.sujet ?? '').replace(/"/g, '""')}"`)];
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob(['\ufeff' + lines.join('\n')], { type: 'text/csv' }));
    a.download = 'projets.csv';
    a.click();
    URL.revokeObjectURL(a.href);
  }
}
