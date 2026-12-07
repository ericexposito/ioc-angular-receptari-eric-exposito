# Receptari

## Autor/a

Eric Expósito Torres

## Descripció

Aplicació Angular per consultar receptes de cuina des d'una API local. Es poden cercar i filtrar, veure el detall de cada recepta per pestanyes i, després d'iniciar sessió, afegir-ne de noves. La branca d'aquest lliurament és `ra4-navegacio` (EAC4).

## Versions utilitzades

- Node.js: 24.21.0
- npm: 11.19.0
- Angular CLI: 22.2.1
- Angular: 22.2.1
- Angular CDK: 22.3.2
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

`ra4-navegacio`. Parteix de `ra3-serveis`.

Repositori: https://github.com/ericexposito/ioc-angular-receptari-eric-exposito

## Mapa de rutes

| Ruta | Component o secció | Protecció | Funcionalitat |
| --- | --- | --- | --- |
| `/receptes` | `CatalegPageComponent` | No | Cerca i filtre. Estat a la URL: `?q=crema&categoria=Postres`. |
| `/receptes/:id` | `DetallPageComponent` | No | Detall amb pestanyes: `?tab=descripcio`, `?tab=ingredients`, `?tab=dades`. |
| `/estadistiques` | `EstadistiquesPageComponent` | No | Totals per categoria. |
| `/login` | `LoginPageComponent` | No | Login simulat amb `returnUrl`. |
| `/admin/nova` | `features/admin` (`loadChildren`) | Sí (`authGuard`) | Crear una recepta nova. |
| `**` | — | No | Redirigeix a `/receptes`. |

Totes les pàgines són lazy (`loadComponent`) i hi ha preloading amb `PreloadAllModules`. Més detall i el mapa de carpetes a `docs/navegacio.md`.

## Ruta protegida i credencials

- Ruta protegida: `/admin/nova`.
- Usuari: `admin`
- Contrasenya: `receptari`

Si s'hi entra sense sessió, el guard (`src/app/guards/auth.guard.ts`) porta a `/login?returnUrl=%2Fadmin%2Fnova`. Després d'iniciar sessió es torna a `/admin/nova`. L'estat de l'usuari és un `signal` a `src/app/services/auth.service.ts`.

## Rendiment

- **OnPush**: `ReceptaListComponent` i `ReceptaCardComponent` declaren `ChangeDetectionStrategy.OnPush`. A Angular 22 ja és el valor per defecte, però el poso explícit perquè es vegi la decisió. Són compatibles perquè només depenen dels `@Input` i el catàleg sempre els passa un array nou (el `computed` de `receptesFiltrades` torna un `filter()`). L'estat del catàleg està en signals (`toSignal` + `computed`).
- **Angular CDK**: el llistat de receptes fa servir `cdk-virtual-scroll-viewport` amb `*cdkVirtualFor` (`itemSize` de 176 px). Només es pinten al DOM les targetes visibles.
- **@defer**: al detall, el bloc «Altres ...» (receptes de la mateixa categoria) va dins de `@defer (on viewport)`. Queda sota el contingut principal i no cal per veure la recepta, així que es baixa en un chunk a part quan arriba a la pantalla.

### Build de producció

`ng build` (configuració production):

```
Initial chunk files | Names                           |  Raw size | Estimated transfer size
main-FL3ERL7R.js    | main                            | 311.02 kB |                84.68 kB
styles-SVJQP4YI.css | styles                          |  76 bytes |                76 bytes

                    | Initial total                   | 311.09 kB |                84.75 kB

Lazy chunk files    | Names                           |  Raw size | Estimated transfer size
chunk-Dj1hm4Dc.js   | -                               |  45.56 kB |                 9.79 kB
chunk-BaiSZ11h.js   | cataleg-page-component          |  39.07 kB |                10.55 kB
chunk-DBMC-0er.js   | detall-page-component           |   6.20 kB |                 2.24 kB
chunk-ClKfnNQm.js   | admin-page-component            |   4.95 kB |                 1.94 kB
chunk-eanGh0ba.js   | login-page-component            |   4.00 kB |                 1.55 kB
chunk-Danx4Q-A.js   | receptes-relacionades-component |   2.06 kB |               998 bytes
chunk-BjLH0dsd.js   | estadistiques-page-component    |   1.98 kB |               900 bytes
chunk-DGSDK2X_.js   | -                               |   1.58 kB |               693 bytes
chunk-C4lYu-TN.js   | -                               | 913 bytes |               913 bytes
chunk-CsSmw8Rg.js   | admin-routes                    | 204 bytes |               204 bytes
chunk-6Z4gYbIu.js   | -                               |  63 bytes |                63 bytes
```

- Mida inicial: 311.09 kB (84.75 kB transferits). Queda per sota del pressupost de 500 kB d'`angular.json`.
- Chunks lazy: una per pàgina, `admin-routes` per la secció d'administració i `receptes-relacionades-component` pel `@defer`.

## API i serveis

- `src/app/api-url.ts`: URL base `http://localhost:3000`.
- `src/app/services/receptes-api.service.ts`: `ReceptesApiService`. Fa els GET i el POST, adapta la resposta, guarda l'estat de càrrega i d'error, i el `switchMap` és a l'observable `estat$` (mètodes `carregar()` i `reintentar()`).
- `src/app/adapters/recepta.adapter.ts`: passa la resposta de l'API al model intern.

Més detall a `docs/serveis.md` i `docs/models.md`.

## Formularis

- `src/app/components/recepta-filters`: formulari reactiu de cerca, amb `minLength(3)`, validador asíncron, debounce de 400 ms i historial a `localStorage` (clau `receptari-cerques`).
- `src/app/features/admin/admin-page`: formulari «Nova recepta» (ruta protegida).
- `src/app/pages/login-page`: formulari d'inici de sessió.

Més detall a `docs/formularis.md`.
