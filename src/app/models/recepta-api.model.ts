export interface ReceptaApi {
  id: number;
  titol: string;
  descripcio: string;
  categoria: string;
  dataCreacio: string;
  tempsPreparacio: number;
  destacada?: boolean;
  ingredients?: string[];
}
