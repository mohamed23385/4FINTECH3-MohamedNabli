import { Component, inject, signal } from '@angular/core';
import { forkJoin } from 'rxjs';
import { EntrepriseService } from '../../services/entreprise.service';
import { EquipeService } from '../../services/equipe.service';
import { ProjetService } from '../../services/projet.service';

@Component({
  selector: 'app-assistant',
  styleUrl: './bonus.css',
  template: `<div class="box"><h1>Assistant</h1>
    <div class="card">@for (m of messages(); track $index) { <p [class.me]="m.me">{{ m.text }}</p> }</div>
    <div class="row">
      <input #q placeholder="Ex : combien d'équipes ? liste des entreprises" (keyup.enter)="ask(q.value); q.value=''">
      <button class="btn btn-primary" (click)="ask(q.value); q.value=''">Envoyer</button>
    </div></div>`
})
export class Assistant {
  private entreprises = inject(EntrepriseService);
  private equipes = inject(EquipeService);
  private projets = inject(ProjetService);
  messages = signal([{ me: false, text: 'Bonjour ! Posez une question sur les entreprises, équipes ou projets.' }]);

  private say(text: string, me = false) { this.messages.update(m => [...m, { me, text }]); }

  ask(question: string) {
    const q = question.trim().toLowerCase();
    if (!q) return;
    this.say(question, true);
    forkJoin({ en: this.entreprises.getAll(), eq: this.equipes.getAll(), pr: this.projets.getAll() }).subscribe({
      next: ({ en, eq, pr }) => {
        const count = q.includes('combien');
        const found = en.find(e => q.includes(e.nom.toLowerCase()));
        if (found) {
          const teams = eq.filter(t => t.entreprise?.id === found.id).map(t => t.nom);
          this.say(`${found.nom}, ${found.adresse}. Équipes : ${teams.join(', ') || 'aucune'}`);
        } else if (q.includes('équipe') || q.includes('equipe')) {
          this.say(count ? `Il y a ${eq.length} équipe(s).` : eq.map(t => t.nom).join('\n') || 'Aucune équipe.');
        } else if (q.includes('projet')) {
          this.say(count ? `Il y a ${pr.length} projet(s).` : pr.map(p => p.sujet).join('\n') || 'Aucun projet.');
        } else if (q.includes('entreprise')) {
          this.say(count ? `Il y a ${en.length} entreprise(s).` : en.map(e => e.nom).join('\n') || 'Aucune entreprise.');
        } else {
          this.say('Je réponds sur les entreprises, les équipes et les projets.');
        }
      },
      error: () => this.say('Le serveur ne répond pas. Réessayez.')
    });
  }
}
