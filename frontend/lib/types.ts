export type StatutAnimal = "Disponible" | "Adopte";

export type StatutDemande = "EnAttente" | "Acceptee" | "Refusee";

export interface Animal {
  id: number;
  nom: string;
  espece: string;
  race: string;
  age: number;
  sexe: string;
  description: string;
  photo: string | null;
  statut: StatutAnimal;
  nbDemandes: number;
  nbDemandesEnAttente: number;
}

export interface AnimalInput {
  nom: string;
  espece: string;
  race: string;
  age: number;
  sexe: string;
  description: string;
  photo?: string | null;
}

export interface DemandeAdoption {
  id: number;
  animalId: number;
  animalNom: string;
  animalEspece: string;
  animalRace: string;
  animalStatut: StatutAnimal;
  nomAdoptant: string;
  email: string;
  telephone: string;
  dateDemande: string;
  statut: StatutDemande;
}

export interface CreateDemandeInput {
  animalId: number;
  nomAdoptant: string;
  email: string;
  telephone: string;
}

export interface Stats {
  totalAnimaux: number;
  animauxDisponibles: number;
  animauxAdoptes: number;
  totalDemandes: number;
  demandesEnAttente: number;
  demandesAcceptees: number;
  demandesRefusees: number;
}

export interface UserSession {
  estAuthentifie: boolean;
  nomUtilisateur: string;
}
