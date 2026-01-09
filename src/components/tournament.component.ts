import { Component } from '@angular/core';

@Component({
  selector: 'app-tournament',
  standalone: true,
  template: `
    <div class="pt-12 pb-20 bg-zinc-950 min-h-screen">
      <!-- Header -->
      <div class="container mx-auto px-4 mb-16 text-center">
        <h1 class="display-font text-5xl font-bold text-white mb-4">L'ESPRIT <span class="text-amber-500">BATAILLE</span></h1>
        <p class="text-xl text-zinc-400 max-w-3xl mx-auto">Plus qu'un tournoi, c'est une célébration de la culture du football de rue ivoirien.</p>
      </div>

      <!-- History & Vision -->
      <div class="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-24">
        <div>
           <img src="https://picsum.photos/seed/history/800/600" alt="History" class="rounded-lg shadow-2xl shadow-amber-500/10 border border-zinc-800">
        </div>
        <div>
          <h2 class="display-font text-3xl font-bold text-white mb-6">HISTOIRE ET VISION</h2>
          <p class="text-zinc-300 mb-6 leading-relaxed">
            La "Bataille du Trône" est née de la volonté de structurer le football de petits poteaux, véritable religion dans nos quartiers. Depuis 2022, nous rassemblons les meilleures équipes d'Abidjan pour s'affronter dans une arène digne de leur talent.
          </p>
          <ul class="space-y-4">
            <li class="flex items-start">
              <span class="text-emerald-500 mr-3 text-xl">✓</span>
              <span class="text-zinc-300">Valoriser les talents locaux</span>
            </li>
            <li class="flex items-start">
              <span class="text-emerald-500 mr-3 text-xl">✓</span>
              <span class="text-zinc-300">Renforcer la cohésion sociale</span>
            </li>
            <li class="flex items-start">
              <span class="text-emerald-500 mr-3 text-xl">✓</span>
              <span class="text-zinc-300">Professionnaliser la pratique</span>
            </li>
          </ul>
        </div>
      </div>

      <!-- Values Grid -->
      <div class="bg-zinc-900 py-20">
        <div class="container mx-auto px-4">
          <h2 class="display-font text-3xl font-bold text-white text-center mb-12">NOS VALEURS</h2>
          <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div class="text-center p-6 border border-zinc-800 rounded hover:border-amber-500 transition-colors">
              <div class="text-4xl mb-4">🤝</div>
              <h3 class="text-xl font-bold text-white mb-2">FAIR-PLAY</h3>
              <p class="text-zinc-400 text-sm">Le respect de l'adversaire avant tout.</p>
            </div>
            <div class="text-center p-6 border border-zinc-800 rounded hover:border-amber-500 transition-colors">
              <div class="text-4xl mb-4">🔥</div>
              <h3 class="text-xl font-bold text-white mb-2">PASSION</h3>
              <p class="text-zinc-400 text-sm">L'amour du maillot et du jeu.</p>
            </div>
            <div class="text-center p-6 border border-zinc-800 rounded hover:border-amber-500 transition-colors">
              <div class="text-4xl mb-4">✊</div>
              <h3 class="text-xl font-bold text-white mb-2">COMMUNAUTÉ</h3>
              <p class="text-zinc-400 text-sm">Représenter son quartier avec fierté.</p>
            </div>
            <div class="text-center p-6 border border-zinc-800 rounded hover:border-amber-500 transition-colors">
              <div class="text-4xl mb-4">💎</div>
              <h3 class="text-xl font-bold text-white mb-2">EXCELLENCE</h3>
              <p class="text-zinc-400 text-sm">Viser le plus haut niveau.</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Editions -->
      <div class="container mx-auto px-4 py-20">
         <h2 class="display-font text-3xl font-bold text-white mb-12 border-l-4 border-amber-500 pl-4">ÉDITIONS PRÉCÉDENTES</h2>
         
         <div class="bg-zinc-900 rounded-lg overflow-hidden flex flex-col md:flex-row">
           <div class="md:w-1/3">
             <img src="https://picsum.photos/seed/edition1/600/600" alt="Edition 1" class="w-full h-full object-cover">
           </div>
           <div class="p-8 md:w-2/3 flex flex-col justify-center">
             <div class="text-emerald-500 font-bold uppercase tracking-wider mb-2">2023</div>
             <h3 class="text-2xl font-bold text-white mb-4">L'Année de l'Inauguration</h3>
             <p class="text-zinc-400 mb-6">
               La première édition a vu le sacre des Lions de Yopougon face aux Guerriers d'Adjamé dans une finale sous haute tension. Plus de 5000 spectateurs réunis.
             </p>
             <div class="grid grid-cols-3 gap-4 border-t border-zinc-800 pt-6">
               <div>
                 <div class="text-2xl font-bold text-amber-500">12</div>
                 <div class="text-xs text-zinc-500 uppercase">Équipes</div>
               </div>
               <div>
                 <div class="text-2xl font-bold text-amber-500">32</div>
                 <div class="text-xs text-zinc-500 uppercase">Matchs</div>
               </div>
               <div>
                 <div class="text-2xl font-bold text-amber-500">128</div>
                 <div class="text-xs text-zinc-500 uppercase">Buts</div>
               </div>
             </div>
           </div>
         </div>
      </div>

    </div>
  `
})
export class TournamentComponent {}