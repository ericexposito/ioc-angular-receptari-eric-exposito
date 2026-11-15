# Mapatge API → model intern

L'API (`GET http://localhost:3000/receptes`) retorna `ReceptaApi`. L'adaptador `adaptarRecepta` la converteix al model intern `Recepta`.

| Camp API (`ReceptaApi`) | Camp intern (`Recepta`) | Normalització |
| --- | --- | --- |
| `id: number` | `id: number` | Es copia. |
| `titol: string` | `titol: string` | `trim()`. Si queda buit, `Sense títol`. |
| `descripcio: string` | `descripcio: string` | `trim()`. Si queda buit, `Sense descripció`. |
| `categoria: string` | `categoria: CategoriaRecepta` | Es passa a `Entrants`, `Primers`, `Segons` o `Postres`. Si no coincideix, `Primers`. |
| `dataCreacio: string` | `dataCreacio: string` | `trim()`. L'API ja la dona com `YYYY-MM-DD`. |
| `tempsPreparacio: number` | `tempsPreparacio: number` | `Number`. Si no és finit, `0`. |
| `destacada?: boolean` | `destacada?: boolean` | Si falta, `false`. |
| No ve de l'API | `estat: EstatRecepta` | Valor per defecte: `Publicada`. |
| `ingredients?: string[]` | `ingredients: string[]` | Si falta, `[]`. |

Fitxers:

- Model API: `src/app/models/recepta-api.model.ts`
- Model intern: `src/app/models/recepta.model.ts`
- Adaptador: `src/app/adapters/recepta.adapter.ts`
