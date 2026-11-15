import { ReceptaApi } from '../models/recepta-api.model';
import { CategoriaRecepta, Recepta } from '../models/recepta.model';

const CATEGORIES: CategoriaRecepta[] = ['Entrants', 'Primers', 'Segons', 'Postres'];

export function adaptarRecepta(api: ReceptaApi): Recepta {
  const titol = api.titol.trim();
  const descripcio = api.descripcio.trim();
  const temps = Number(api.tempsPreparacio);

  return {
    id: api.id,
    titol: titol || 'Sense títol',
    descripcio: descripcio || 'Sense descripció',
    categoria: normalitzarCategoria(api.categoria),
    dataCreacio: api.dataCreacio.trim(),
    tempsPreparacio: Number.isFinite(temps) ? temps : 0,
    destacada: api.destacada ?? false,
    estat: 'Publicada',
    ingredients: api.ingredients ?? []
  };
}

export function adaptarReceptes(receptes: ReceptaApi[]): Recepta[] {
  return receptes.map((recepta) => adaptarRecepta(recepta));
}

function normalitzarCategoria(valor: string): CategoriaRecepta {
  const trobada = CATEGORIES.find((categoria) => categoria.toLowerCase() === valor.trim().toLowerCase());
  return trobada ?? 'Primers';
}
