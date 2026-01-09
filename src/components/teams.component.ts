import { Component, inject } from '@angular/core';
import { DataService } from '../services/data.service';

@Component({
  selector: 'app-teams',
  standalone: true,
  template: `
    <div class="pt-12 pb-20 bg-zinc-950 min-h-screen">
      <div class="container mx-auto px-4">
        <h1 class="display-font text-5xl font-bold text-white mb-12 text-center">LES <span class="text-amber-500">GLADIATEURS</span></h1>
        
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          @for (team of dataService.teams(); track team.id) {
            <div class="bg-zinc-900 border border-zinc-800 rounded-lg overflow-hidden group hover:border-amber-500 transition-all duration-300">
              <!-- Banner/Logo Area -->
              <div class="h-32 bg-gradient-to-r from-zinc-800 to-zinc-900 relative">
                <div class="absolute -bottom-8 left-6">
                  <div class="w-20 h-20 rounded-full bg-black border-2 border-amber-500 p-1">
                    <img [src]="team.logo" [alt]="team.name" class="w-full h-full rounded-full object-cover">
                  </div>
                </div>
                <div class="absolute top-4 right-4 bg-black/50 px-3 py-1 rounded text-xs font-bold text-white uppercase border border-white/10">
                  {{team.neighborhood}}
                </div>
              </div>

              <!-- Content -->
              <div class="pt-12 px-6 pb-6">
                <h3 class="text-2xl font-bold text-white mb-2 group-hover:text-amber-500 transition-colors">{{team.name}}</h3>
                <p class="text-zinc-400 text-sm mb-6 h-10 line-clamp-2">{{team.description}}</p>
                
                <!-- Mini Stats -->
                <div class="grid grid-cols-3 gap-2 bg-zinc-950 p-4 rounded border border-zinc-800">
                  <div class="text-center">
                    <div class="text-white font-bold">{{team.played}}</div>
                    <div class="text-[10px] text-zinc-500 uppercase">Matchs</div>
                  </div>
                  <div class="text-center border-l border-zinc-800">
                    <div class="text-emerald-500 font-bold">{{team.won}}</div>
                    <div class="text-[10px] text-zinc-500 uppercase">Vict.</div>
                  </div>
                  <div class="text-center border-l border-zinc-800">
                    <div class="text-amber-500 font-bold">{{team.goals}}</div>
                    <div class="text-[10px] text-zinc-500 uppercase">Buts</div>
                  </div>
                </div>
              </div>
            </div>
          }
        </div>
      </div>
    </div>
  `
})
export class TeamsComponent {
  dataService = inject(DataService);
}