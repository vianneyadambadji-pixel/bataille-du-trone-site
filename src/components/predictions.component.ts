
import { Component, inject } from '@angular/core';
import { DataService } from '../services/data.service';

@Component({
  selector: 'app-predictions',
  standalone: true,
  template: `
    <div class="pt-12 pb-20 bg-zinc-950 min-h-screen">
      <div class="container mx-auto px-4 text-center mb-12">
        <h1 class="display-font text-4xl md:text-5xl font-bold text-white mb-4">VOTE DU <span class="text-amber-500">PUBLIC</span></h1>
        <p class="text-zinc-400">Qui est le favori du peuple ? Soutenez votre équipe !</p>
      </div>

      <div class="container mx-auto px-4">
        <!-- Live Poll -->
        <div class="bg-zinc-900 rounded-xl p-8 border border-zinc-800 max-w-4xl mx-auto mb-16 relative overflow-hidden">
          <div class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-500 via-emerald-500 to-amber-500"></div>
          
          <h2 class="text-2xl font-bold text-white mb-8 text-center">ÉQUIPE LA PLUS POPULAIRE</h2>

          @if (dataService.hasVoted()) {
            <div class="bg-emerald-900/30 border border-emerald-500/50 p-6 rounded-lg text-center animate-pulse">
              <div class="text-emerald-500 text-4xl mb-2">✓</div>
              <h3 class="text-xl font-bold text-white">Merci pour votre vote !</h3>
              <p class="text-zinc-400 text-sm">Votre voix a été comptabilisée.</p>
            </div>
            
            <div class="mt-8 space-y-4">
              <h3 class="text-zinc-500 text-sm font-bold uppercase tracking-widest mb-4">Tendances Actuelles</h3>
              @for (team of dataService.teams(); track team.id) {
                 <div class="relative pt-1">
                  <div class="flex mb-2 items-center justify-between">
                    <div>
                      <span class="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-zinc-300 bg-zinc-800">
                        {{team.name}}
                      </span>
                    </div>
                    <div class="text-right">
                      <span class="text-xs font-semibold inline-block text-amber-500">
                        {{getPercentage(team.id)}}%
                      </span>
                    </div>
                  </div>
                  <div class="overflow-hidden h-2 mb-4 text-xs flex rounded bg-zinc-800">
                    <div [style.width.%]="getPercentage(team.id)" class="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-amber-500 transition-all duration-1000"></div>
                  </div>
                </div>
              }
            </div>

          } @else {
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              @for (team of dataService.teams(); track team.id) {
                <button (click)="vote(team.id)" class="group relative flex items-center p-4 bg-zinc-950 border border-zinc-800 rounded-lg hover:border-amber-500 transition-all text-left">
                  <img [src]="team.logo" class="w-12 h-12 rounded-full object-cover mr-4 border border-zinc-700">
                  <div>
                    <div class="font-bold text-white group-hover:text-amber-500 transition-colors">{{team.name}}</div>
                    <div class="text-xs text-zinc-500">{{team.neighborhood}}</div>
                  </div>
                  <div class="absolute right-4 opacity-0 group-hover:opacity-100 transition-opacity text-emerald-500 font-bold uppercase text-xs border border-emerald-500 px-2 py-1 rounded">
                    Voter
                  </div>
                </button>
              }
            </div>
          }
        </div>

        <!-- Call to Action for Weekly Predictions -->
        <div class="max-w-4xl mx-auto bg-gradient-to-r from-zinc-900 to-zinc-800 rounded-xl p-8 md:p-12 text-center border border-white/5">
           <h3 class="text-2xl font-bold text-white mb-4">DEVINEZ LE SCORE EXACT</h3>
           <p class="text-zinc-400 mb-8">Les pronostics pour la prochaine journée ouvrent bientôt. Tentez de gagner des maillots officiels !</p>
           <button class="px-8 py-3 bg-zinc-700 text-zinc-400 font-bold rounded cursor-not-allowed uppercase tracking-wider" disabled>
             Bientôt disponible
           </button>
        </div>
      </div>
    </div>
  `
})
export class PredictionsComponent {
  dataService = inject(DataService);

  vote(id: number) {
    this.dataService.voteForTeam(id);
  }

  getPercentage(id: number): number {
    const votes = this.dataService.votes();
    const total = (Object.values(votes) as number[]).reduce((a, b) => a + b, 0);
    const teamVotes = votes[id] || 0;
    
    // Fake some data if empty for visual demo
    if (total === 0) return Math.floor(Math.random() * 30); 
    
    return Math.round((teamVotes / total) * 100);
  }
}
