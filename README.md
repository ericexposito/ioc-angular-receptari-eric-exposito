# Receptari

## Autor/a

Eric Expósito Torres

## Descripció

Aplicació Angular per consultar receptes de cuina des d'una API local, filtrar-les i afegir-ne de noves. La branca d'aquest lliurament és `ra3-serveis` (EAC3).

## Versions utilitzades

- Node.js: 24.21.0
- npm: 11.19.0
- Angular CLI: 22.2.1
- Angular: 22.2.1
- TypeScript: 6.0.3
- Git: 2.55.0

## Com instal·lar i executar el projecte

```
npm install
npm run api
ng serve
```

Cal tenir els dos processos en marxa. L'API queda a http://localhost:3000 i l'aplicació a http://localhost:4200.

El script `api` executa `json-server --watch db.json --port 3000`. Les receptes es llegeixen de `db.json`, a l'URL http://localhost:3000/receptes.

Altres comandes:

```
npm test
npm run build
```

`npm test` executa `ng test`. En aquest projecte es pot llançar una sola vegada amb `npx ng test --watch=false`.

## Branca de treball

`ra3-serveis`. Parteix de `ra2-components`.

Repositori: https://github.com/ericexposito/ioc-angular-receptari-eric-exposito

## API i serveis

- `src/app/api-url.ts`: URL base `http://localhost:3000`.
- `src/app/services/receptes-api.service.ts`: `ReceptesApiService`. Fa el GET i el POST, adapta la resposta, guarda l'estat de càrrega i d'error, i el `switchMap` és a l'observable `estat$` (mètodes `carregar()` i `reintentar()`).
- `src/app/adapters/recepta.adapter.ts`: passa la resposta de l'API al model intern.

Més detall a `docs/serveis.md` i `docs/models.md`.

## Formularis

- `src/app/components/recepta-filters`: formulari reactiu de cerca, amb `minLength(3)`, validador asíncron, debounce de 400 ms i historial a `localStorage` (clau `receptari-cerques`).
- Formulari «Nova recepta» a `src/app/app.component.html`: crea una recepta amb POST.

Més detall a `docs/formularis.md`.
