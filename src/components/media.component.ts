import { Component } from '@angular/core';

@Component({
  selector: 'app-media',
  standalone: true,
  template: `
    <div class="pt-12 pb-20 bg-zinc-950 min-h-screen">
      <div class="container mx-auto px-4">
        <h1 class="display-font text-5xl font-bold text-white mb-12 text-center">ZONE <span class="text-amber-500">MÉDIA</span></h1>

        <!-- Video Section -->
        <div class="mb-20">
          <h2 class="text-2xl font-bold text-white mb-6 border-l-4 border-emerald-500 pl-4">REPLAYS & HIGHLIGHTS</h2>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
            <!-- Main Video -->
            <div class="col-span-1 md:col-span-2 relative aspect-video bg-black rounded-lg overflow-hidden border border-zinc-800 group cursor-pointer">
              <img src="https://picsum.photos/seed/video1/1280/720" class="w-full h-full object-cover opacity-80 group-hover:opacity-60 transition-opacity">
              <div class="absolute inset-0 flex items-center justify-center">
                <div class="w-20 h-20 bg-emerald-600/90 rounded-full flex items-center justify-center pl-2 group-hover:scale-110 transition-transform shadow-lg shadow-emerald-500/20">
                  <div class="w-0 h-0 border-t-[15px] border-t-transparent border-l-[25px] border-l-white border-b-[15px] border-b-transparent"></div>
                </div>
              </div>
              <div class="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black to-transparent">
                <span class="bg-red-600 text-white text-xs font-bold px-2 py-1 rounded uppercase mb-2 inline-block">Top Action</span>
                <h3 class="text-2xl font-bold text-white">Le résumé de la J2 : Buts et Dribbles fous</h3>
              </div>
            </div>
            
            <!-- Side Videos -->
            <div class="relative aspect-video bg-black rounded-lg overflow-hidden border border-zinc-800 group cursor-pointer">
              <img src="https://picsum.photos/seed/video2/600/400" class="w-full h-full object-cover opacity-80 group-hover:opacity-60 transition-opacity">
              <div class="absolute inset-0 flex items-center justify-center">
                 <div class="w-12 h-12 bg-white/20 backdrop-blur rounded-full flex items-center justify-center pl-1 group-hover:bg-amber-500 transition-colors">
                  <div class="w-0 h-0 border-t-[8px] border-t-transparent border-l-[14px] border-l-white border-b-[8px] border-b-transparent"></div>
                </div>
              </div>
              <div class="absolute bottom-4 left-4">
                 <h4 class="text-white font-bold">Interview Coach Yopougon</h4>
              </div>
            </div>

            <div class="relative aspect-video bg-black rounded-lg overflow-hidden border border-zinc-800 group cursor-pointer">
              <img src="https://picsum.photos/seed/video3/600/400" class="w-full h-full object-cover opacity-80 group-hover:opacity-60 transition-opacity">
              <div class="absolute inset-0 flex items-center justify-center">
                 <div class="w-12 h-12 bg-white/20 backdrop-blur rounded-full flex items-center justify-center pl-1 group-hover:bg-amber-500 transition-colors">
                  <div class="w-0 h-0 border-t-[8px] border-t-transparent border-l-[14px] border-l-white border-b-[8px] border-b-transparent"></div>
                </div>
              </div>
              <div class="absolute bottom-4 left-4">
                 <h4 class="text-white font-bold">Best Of : Petits Ponts</h4>
              </div>
            </div>
          </div>
        </div>

        <!-- Photo Gallery -->
        <div>
          <h2 class="text-2xl font-bold text-white mb-6 border-l-4 border-amber-500 pl-4">GALERIE PHOTO</h2>
          <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
            @for (i of [1,2,3,4,5,6,7,8]; track i) {
              <div class="relative group aspect-square overflow-hidden rounded-lg bg-zinc-900">
                <img [src]="'https://picsum.photos/seed/gal' + i + '/400/400'" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0">
                <div class="absolute inset-0 bg-amber-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            }
          </div>
          <div class="text-center mt-12">
            <button class="px-8 py-3 border border-zinc-700 text-white hover:bg-zinc-800 hover:border-amber-500 transition-all font-bold uppercase tracking-widest text-sm rounded">
              Charger plus
            </button>
          </div>
        </div>
      </div>
    </div>
  `
})
export class MediaComponent {}