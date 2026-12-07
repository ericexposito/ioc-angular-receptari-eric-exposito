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

El botó **Aplica filtres** emet els criteris a `CatalegPageComponent`, que els posa a la URL com a queryParams (`q` i `categoria`). **Restableix** buida el formulari i treu els queryParams. Quan la URL canvia (recarregar o anar enrere), la pàgina torna a passar els filtres al formulari amb l'input `filtres`.

Cada `label` té un `for` que coincideix amb l'`id` del camp.

## Historial

Clau de `localStorage`: `receptari-cerques`.

Es desen les últimes 5 cerques vàlides. Si el terme nou és igual que l'últim, no s'afegeix. Llegir i desar van dins d'un `try/catch`. A la vista surt com a «Cerques recents»; clicar un terme recupera la cerca.

## Nova recepta

Des de l'EAC4 és a la ruta protegida `/admin/nova` (`src/app/features/admin/admin-page`). És un formulari reactiu amb títol (mínim 3 caràcters), descripció, categoria, temps (mínim 1) i ingredients separats per comes. El botó **Afegir recepta** fa el POST i, si va bé, navega al detall de la recepta nova.

## Login

Fitxer: `src/app/pages/login-page/login-page.component.ts`. Formulari reactiu amb usuari i contrasenya obligatoris. Si les credencials no són correctes surt «Usuari o contrasenya incorrectes.» i es buida la contrasenya.
