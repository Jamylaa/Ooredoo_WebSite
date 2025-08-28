import { Formulaire } from './formulaire';

export interface BandeCommande {
   idBC?: number;
  libelle: string;
  quantite: number;
  typeProduit: string;
  prixUnitaire: number;
  formulaireIds: number[];
  email?: string; // Adresse e-mail de réception
}