export type CategoriaRecepta = 'Entrants' | 'Primers' | 'Segons' | 'Postres';

export type EstatRecepta = 'Publicada' | 'Esborrany';

export const CATEGORIES_RECEPTA: CategoriaRecepta[] = [
  'Entrants',
  'Primers',
  'Segons',
  'Postres'
];

export interface Recepta {
  id: number;
  titol: string;
  descripcio: string;
  categoria: CategoriaRecepta;
  dataCreacio: string;
  tempsPreparacio: number;
  destacada?: boolean;
  estat: EstatRecepta;
  ingredients: string[];
}