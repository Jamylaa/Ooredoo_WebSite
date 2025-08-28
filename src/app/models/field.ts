export interface Field {
  idField?: number;
  name: string;
  type: string;
  label?: string; // Ajouté
  options?: string[]; // Ajouté uniquement pour les types "select"
}