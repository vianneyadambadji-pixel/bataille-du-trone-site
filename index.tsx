
import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './src/app.component';
import { provideZonelessChangeDetection } from '@angular/core';
import { provideRouter, withHashLocation } from '@angular/router';
import { HomeComponent } from './src/components/home.component';
import { TeamsComponent } from './src/components/teams.component';
import { MatchesComponent } from './src/components/matches.component';
import { PredictionsComponent } from './src/components/predictions.component';
import { MediaComponent } from './src/components/media.component';
import { TournamentComponent } from './src/components/tournament.component';

bootstrapApplication(AppComponent, {
  providers: [
    provideZonelessChangeDetection(),
    provideRouter([
      { path: '', component: HomeComponent },
      { path: 'tournoi', component: TournamentComponent },
      { path: 'equipes', component: TeamsComponent },
      { path: 'matchs', component: MatchesComponent },
      { path: 'pronostics', component: PredictionsComponent },
      { path: 'media', component: MediaComponent },
      { path: '**', redirectTo: '' }
    ], withHashLocation())
  ]
}).catch(err => console.error(err));

// AI Studio always uses an `index.tsx` file for all project types.
