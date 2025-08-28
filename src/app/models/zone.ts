import { Region } from "./region";
import { Secteur } from "./secteur";
import { User } from "./user";

export interface Zone {
    idZone?: number;
    name?: string;
    region?: Region;
    secteurs?: Secteur[];
    chefZone?: User;
} 