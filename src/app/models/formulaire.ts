import { Field } from './field';

export interface Formulaire {
    idFormulaire?: number;
    name: string;
    fields: Field[];
} 