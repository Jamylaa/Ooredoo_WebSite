import { Zone } from "./zone";
import { User } from "./user";

export interface Region {
    idRegion?: number;
    name: string;
    zones?: Zone[];
    chefRegion?: User;
} 