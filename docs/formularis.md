# Formularis

## Cerca de receptes

Fitxer: `src/app/components/recepta-filters/recepta-filters.component.ts`

És un formulari reactiu (`ReactiveFormsModule`, `formGroup`).

| Camp | Validador |
| --- | --- |
| `text` | Síncron: `Validators.minLength(3)`. Asíncron: `teResultats`. |
| `categoria` | Cap. Opcions: Totes, Entrants, Primers, Segons, Postres. |

`teResultats` espera 400 ms (`timer(400)`) i després crida `ReceptesApiService.hiHaResultats`. Si cap recepta conté el text, l'error és `senseResultats`.

Els missatges només es veuen si el camp és `dirty` o `touched`:

- Menys de 3 caràcters: «Cal escriure com a mínim 3 caràcters.»
- Sense resultats a l'API: «No hi ha cap recepta amb aquest text.»
- Mentre comprova: «Comprovant si hi ha resultats...»

El botó **Aplica filtres** emet els criteris al component `App`. **Restableix** buida el formulari i torna a mostrar totes les receptes.

Cada `label` té un `for` que coincideix amb l'`id` del camp.

## Historial

Clau de `localStorage`: `receptari-cerques`.

Es desen les últimes 5 cerques vàlides. Si el terme nou és igual que l'últim, no s'afegeix. Llegir i desar van dins d'un `try/catch`. A la vista surt com a «Cerques recents»; clicar un terme recupera la cerca.

## Nova recepta

Formulari de plantilla a `src/app/app.component.html`. Camps: títol, descripció, categoria i temps. El botó **Afegir recepta** crida `crearRecepta()`, que fa el POST.
