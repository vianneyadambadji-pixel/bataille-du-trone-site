import { Component, signal, OnInit, OnDestroy } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  template: `
    <!-- Hero Section -->
    <section class="relative h-[85vh] flex items-center justify-center overflow-hidden">
      <!-- Background Image with Overlay -->
      <div class="absolute inset-0 z-0">
        <img src="https://picsum.photos/seed/football/1920/1080" alt="Background" class="w-full h-full object-cover">
        <div class="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/80 to-zinc-950/40"></div>
        <div class="absolute inset-0 bg-black/40"></div>
      </div>

      <div class="relative z-10 container mx-auto px-4 text-center">
        <span class="inline-block py-1 px-3 border border-amber-500 text-amber-500 rounded-full text-sm font-bold tracking-widest uppercase mb-6 animate-pulse">
          Édition 2 - En Cours
        </span>
        <h1 class="display-font text-5xl md:text-7xl lg:text-9xl font-bold text-white mb-6 leading-tight">
          LA BATAILLE <br> <span class="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-600">DU TRÔNE</span>
        </h1>
        <p class="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
          Le tournoi ultime de petits poteaux. Fierté, talent et gloire s'affrontent sur le bitume.
        </p>
        <div class="flex flex-col md:flex-row gap-4 justify-center">
          <a routerLink="/equipes" class="px-8 py-4 bg-amber-500 hover:bg-amber-400 text-black font-bold text-lg uppercase tracking-wider rounded transition-all transform hover:scale-105">
            Voir les équipes
          </a>
          <a routerLink="/pronostics" class="px-8 py-4 bg-transparent border-2 border-white hover:bg-white hover:text-black text-white font-bold text-lg uppercase tracking-wider rounded transition-all">
            Faire un pronostic
          </a>
        </div>
      </div>
    </section>

    <!-- Countdown Section -->
    <section class="py-12 bg-emerald-900/20 border-y border-zinc-800">
      <div class="container mx-auto px-4 text-center">
        <h3 class="text-amber-500 font-bold tracking-widest uppercase mb-8">Prochain grand match dans</h3>
        <div class="flex justify-center gap-4 md:gap-12">
          <div class="text-center">
            <div class="text-4xl md:text-6xl font-bold font-mono text-white">{{days()}}</div>
            <div class="text-zinc-500 text-xs uppercase tracking-wider mt-2">Jours</div>
          </div>
          <div class="text-4xl md:text-6xl font-bold font-mono text-amber-500">:</div>
          <div class="text-center">
            <div class="text-4xl md:text-6xl font-bold font-mono text-white">{{hours()}}</div>
            <div class="text-zinc-500 text-xs uppercase tracking-wider mt-2">Heures</div>
          </div>
          <div class="text-4xl md:text-6xl font-bold font-mono text-amber-500">:</div>
          <div class="text-center">
            <div class="text-4xl md:text-6xl font-bold font-mono text-white">{{minutes()}}</div>
            <div class="text-zinc-500 text-xs uppercase tracking-wider mt-2">Minutes</div>
          </div>
          <div class="text-4xl md:text-6xl font-bold font-mono text-amber-500">:</div>
          <div class="text-center">
            <div class="text-4xl md:text-6xl font-bold font-mono text-white">{{seconds()}}</div>
            <div class="text-zinc-500 text-xs uppercase tracking-wider mt-2">Secondes</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Latest News / Highlights -->
    <section class="py-20 bg-zinc-950">
      <div class="container mx-auto px-4">
        <div class="flex justify-between items-end mb-12">
          <div>
            <h2 class="display-font text-4xl md:text-5xl font-bold text-white mb-2">TEMPS FORTS</h2>
            <div class="h-1 w-20 bg-amber-500"></div>
          </div>
          <a routerLink="/media" class="hidden md:block text-amber-500 hover:text-amber-400 font-bold uppercase tracking-wider text-sm">Voir tout</a>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <!-- Card 1 -->
          <div class="group cursor-pointer">
            <div class="relative h-64 overflow-hidden rounded-lg mb-4">
              <img src="https://picsum.photos/seed/match1/600/400" alt="Match" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110">
              <div class="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors"></div>
              <div class="absolute bottom-4 left-4 bg-emerald-600 text-white text-xs font-bold px-2 py-1 uppercase rounded">Résultat</div>
            </div>
            <h3 class="text-xl font-bold text-white group-hover:text-amber-500 transition-colors mb-2">Victoire écrasante des Lions de Yopougon</h3>
            <p class="text-zinc-400 text-sm">Un match d'anthologie qui restera gravé dans les mémoires de cette édition.</p>
          </div>

          <!-- Card 2 -->
          <div class="group cursor-pointer">
             <div class="relative h-64 overflow-hidden rounded-lg mb-4">
              <img src="https://picsum.photos/seed/player/600/400" alt="Player" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110">
              <div class="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors"></div>
               <div class="absolute bottom-4 left-4 bg-amber-500 text-black text-xs font-bold px-2 py-1 uppercase rounded">Interview</div>
            </div>
            <h3 class="text-xl font-bold text-white group-hover:text-amber-500 transition-colors mb-2">Le capitaine d'Abobo confiant</h3>
            <p class="text-zinc-400 text-sm">"Nous sommes venus pour le trophée, rien d'autre." - Déclaration choc.</p>
          </div>

          <!-- Card 3 -->
          <div class="group cursor-pointer">
             <div class="relative h-64 overflow-hidden rounded-lg mb-4">
              <img src="https://picsum.photos/seed/crowd/600/400" alt="Crowd" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110">
              <div class="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors"></div>
               <div class="absolute bottom-4 left-4 bg-zinc-700 text-white text-xs font-bold px-2 py-1 uppercase rounded">Ambiance</div>
            </div>
            <h3 class="text-xl font-bold text-white group-hover:text-amber-500 transition-colors mb-2">Une ambiance électrique à Treichville</h3>
            <p class="text-zinc-400 text-sm">Les supporters ont mis le feu lors de la dernière journée de phase de poules.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Sponsors -->
    <section class="py-12 border-t border-zinc-900 bg-zinc-950">
      <div class="container mx-auto px-4 text-center">
        <h4 class="text-zinc-500 uppercase tracking-widest font-bold mb-8">Nos Partenaires Officiels</h4>
        <div class="flex flex-wrap justify-center items-center gap-12 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
           <div class="text-2xl font-bold text-white">SOLIBRA</div>
           <div class="text-2xl font-bold text-white">ORANGE</div>
           <div class="text-2xl font-bold text-white">CANAL+</div>
           <div class="text-2xl font-bold text-white">WAVE</div>
        </div>
      </div>
    </section>
  `
})
export class HomeComponent implements OnInit, OnDestroy {
  days = signal(12);
  hours = signal(5);
  minutes = signal(42);
  seconds = signal(18);
  private intervalId: any;

  ngOnInit() {
    this.intervalId = setInterval(() => {
      this.updateCountdown();
    }, 1000);
  }

  ngOnDestroy() {
    if (this.intervalId) clearInterval(this.intervalId);
  }

  updateCountdown() {
    let s = this.seconds() - 1;
    if (s < 0) {
      s = 59;
      let m = this.minutes() - 1;
      if (m < 0) {
        m = 59;
        let h = this.hours() - 1;
        if (h < 0) {
          h = 23;
          let d = this.days() - 1;
          this.days.set(d);
        }
        this.hours.set(h);
      }
      this.minutes.set(m);
    }
    this.seconds.set(s);
  }
}