import { Secteur } from "./secteur";
import { User } from "./user";

export interface Pos {
    idPoS?: number;
    name: string;
    secteur?: Secteur;
    chefPOS?: User;
} 