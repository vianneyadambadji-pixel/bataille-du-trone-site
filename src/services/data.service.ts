import { Injectable, signal, computed } from '@angular/core';

export interface Team {
  id: number;
  name: string;
  neighborhood: string;
  logo: string;
  played: number;
  won: number;
  goals: number;
  description: string;
}

export interface Match {
  id: number;
  team1Id: number;
  team2Id: number;
  score1: number | null;
  score2: number | null;
  date: string; // ISO string
  status: 'upcoming' | 'live' | 'finished';
  videoUrl?: string;
}

@Injectable({
  providedIn: 'root'
})
export class DataService {
  // Mock Data
  teams = signal<Team[]>([
    { id: 1, name: "Lions de Yopougon", neighborhood: "Yopougon", logo: "https://picsum.photos/seed/team1/100/100", played: 3, won: 2, goals: 8, description: "La force brute de Yopougon. Champions en titre." },
    { id: 2, name: "Aigles d'Abobo", neighborhood: "Abobo", logo: "https://picsum.photos/seed/team2/100/100", played: 3, won: 1, goals: 5, description: "Rapides, techniques et imprévisibles." },
    { id: 3, name: "Requins de Cocody", neighborhood: "Cocody", logo: "https://picsum.photos/seed/team3/100/100", played: 3, won: 3, goals: 12, description: "L'élégance et la tactique au service du jeu." },
    { id: 4, name: "Cobras de Marcory", neighborhood: "Marcory", logo: "https://picsum.photos/seed/team4/100/100", played: 3, won: 0, goals: 2, description: "Une équipe jeune qui a tout à prouver." },
    { id: 5, name: "Panthères de Treichville", neighborhood: "Treichville", logo: "https://picsum.photos/seed/team5/100/100", played: 2, won: 1, goals: 4, description: "Historiques et redoutables sur petit terrain." },
    { id: 6, name: "Guerriers d'Adjamé", neighborhood: "Adjamé", logo: "https://picsum.photos/seed/team6/100/100", played: 2, won: 1, goals: 3, description: "Un mental d'acier, ils ne lâchent rien." },
  ]);

  matches = signal<Match[]>([
    { id: 1, team1Id: 1, team2Id: 2, score1: 2, score2: 1, date: "2023-11-10T16:00:00", status: 'finished' },
    { id: 2, team1Id: 3, team2Id: 4, score1: 4, score2: 0, date: "2023-11-11T16:00:00", status: 'finished' },
    { id: 3, team1Id: 5, team2Id: 6, score1: 1, score2: 1, date: "2023-11-12T16:00:00", status: 'finished' },
    { id: 4, team1Id: 1, team2Id: 3, score1: null, score2: null, date: "2023-11-20T18:00:00", status: 'upcoming' },
    { id: 5, team1Id: 2, team2Id: 5, score1: null, score2: null, date: "2023-11-21T18:00:00", status: 'upcoming' },
    { id: 6, team1Id: 4, team2Id: 6, score1: null, score2: null, date: "2023-11-22T18:00:00", status: 'upcoming' },
  ]);

  // Voting System
  votes = signal<Record<number, number>>({}); // TeamID -> Count
  hasVoted = signal<boolean>(false);

  constructor() {}

  voteForTeam(teamId: number) {
    if (this.hasVoted()) return;
    
    const currentVotes = this.votes();
    const newCount = (currentVotes[teamId] || 0) + 1;
    
    this.votes.update(v => ({...v, [teamId]: newCount}));
    this.hasVoted.set(true);
  }

  getTeam(id: number) {
    return this.teams().find(t => t.id === id);
  }
}