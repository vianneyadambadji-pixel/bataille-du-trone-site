import { Component, inject, computed } from '@angular/core';
import { DataService, Match } from '../services/data.service';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-matches',
  standalone: true,
  imports: [DatePipe],
  template: `
    <div class="pt-12 pb-20 bg-zinc-950 min-h-screen">
      <div class="container mx-auto px-4">
        <h1 class="display-font text-4xl md:text-5xl font-bold text-white mb-12 text-center">CALENDRIER & <span class="text-emerald-500">RÉSULTATS</span></h1>

        <div class="max-w-4xl mx-auto">
          <!-- Filters (Visual only for this demo) -->
          <div class="flex justify-center space-x-4 mb-8">
            <button class="px-4 py-2 bg-amber-500 text-black font-bold rounded text-sm uppercase">Tout</button>
            <button class="px-4 py-2 bg-zinc-800 text-zinc-400 hover:text-white font-bold rounded text-sm uppercase">Terminés</button>
            <button class="px-4 py-2 bg-zinc-800 text-zinc-400 hover:text-white font-bold rounded text-sm uppercase">À venir</button>
          </div>

          <!-- Matches List -->
          <div class="space-y-4">
            @for (match of sortedMatches(); track match.id) {
              <div class="bg-zinc-900 border border-zinc-800 rounded-lg p-6 flex flex-col md:flex-row items-center justify-between hover:border-zinc-700 transition-colors">
                
                <!-- Date/Status -->
                <div class="flex flex-row md:flex-col items-center md:items-start justify-between w-full md:w-auto mb-4 md:mb-0 md:mr-8 min-w-[100px]">
                  <span class="text-zinc-400 text-sm font-bold">{{match.date | date:'dd MMM'}}</span>
                  <span class="text-zinc-500 text-xs">{{match.date | date:'HH:mm'}}</span>
                  @if (match.status === 'finished') {
                    <span class="mt-1 px-2 py-0.5 bg-zinc-800 text-zinc-400 text-[10px] uppercase font-bold rounded">Terminé</span>
                  } @else if (match.status === 'live') {
                     <span class="mt-1 px-2 py-0.5 bg-red-600 text-white text-[10px] uppercase font-bold rounded animate-pulse">En Direct</span>
                  } @else {
                     <span class="mt-1 px-2 py-0.5 bg-emerald-900 text-emerald-500 text-[10px] uppercase font-bold rounded">À venir</span>
                  }
                </div>

                <!-- Score Board -->
                <div class="flex-grow flex items-center justify-center w-full">
                  <!-- Team 1 -->
                  <div class="flex-1 flex flex-col md:flex-row items-center justify-end text-right gap-4">
                    <span class="text-white font-bold text-lg md:text-xl">{{getTeamName(match.team1Id)}}</span>
                    <img [src]="getTeamLogo(match.team1Id)" class="w-10 h-10 rounded-full border border-zinc-700 bg-black object-cover">
                  </div>

                  <!-- Score -->
                  <div class="px-6 flex flex-col items-center">
                    <div class="bg-zinc-950 px-4 py-2 rounded border border-zinc-800 text-2xl font-mono font-bold text-white tracking-widest min-w-[100px] text-center">
                      @if (match.status === 'upcoming') {
                        VS
                      } @else {
                        {{match.score1}} - {{match.score2}}
                      }
                    </div>
                  </div>

                  <!-- Team 2 -->
                  <div class="flex-1 flex flex-col-reverse md:flex-row items-center justify-start text-left gap-4">
                    <img [src]="getTeamLogo(match.team2Id)" class="w-10 h-10 rounded-full border border-zinc-700 bg-black object-cover">
                    <span class="text-white font-bold text-lg md:text-xl">{{getTeamName(match.team2Id)}}</span>
                  </div>
                </div>

              </div>
            }
          </div>
        </div>
      </div>
    </div>
  `
})
export class MatchesComponent {
  dataService = inject(DataService);

  sortedMatches = computed(() => {
    return this.dataService.matches().sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  });

  getTeamName(id: number) {
    return this.dataService.getTeam(id)?.name || 'Unknown';
  }
  
  getTeamLogo(id: number) {
    return this.dataService.getTeam(id)?.logo || '';
  }
}