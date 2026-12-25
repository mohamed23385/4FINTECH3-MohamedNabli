import { Assistant } from './pages/bonus/assistant';
import { StatsEquipes } from './pages/bonus/stats-equipes';
import { RechercheProjets } from './pages/bonus/recherche-projets';
import { Budget } from './pages/bonus/budget';
import { Routes } from '@angular/router';
import { EntreprisesComponent } from './pages/entreprises/entreprises';
import { EquipesComponent } from './pages/equipes/equipes';
import { ProjetsComponent } from './pages/projets/projets';
import { ProjetsDetaillesComponent } from './pages/projets-detailles/projets-detailles';

export const routes: Routes = [
  { path: '', redirectTo: 'entreprises', pathMatch: 'full' },
  { path: 'entreprises',       component: EntreprisesComponent },
  { path: 'equipes',           component: EquipesComponent },
  { path: 'projets',           component: ProjetsComponent },
  { path: 'projets-detailles', component: ProjetsDetaillesComponent },
  { path: 'assistant', component: Assistant },
  { path: 'stats-equipes', component: StatsEquipes },
  { path: 'recherche-projets', component: RechercheProjets },
  { path: 'budget', component: Budget },
];
