import { Zone } from "./zone";
import { Pos } from "./pos";
import { User } from "./user";

export interface Secteur {
    idSecteur?: number;
    name?: string;
    zone?: Zone;
    posList?: Pos[];
    chefSecteur?: User;
} 