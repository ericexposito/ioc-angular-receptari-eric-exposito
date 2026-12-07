# Serveis

## ReceptesApiService

Fitxer: `src/app/services/receptes-api.service.ts`

És l'únic servei que parla amb l'API. El component no munta URLs ni fa peticions. La URL base és `API_URL` a `src/app/api-url.ts` (`http://localhost:3000`).

A Angular 22 no s'ha afegit `provideHttpClient()`: `HttpClient` s'injecta directament al servei.

| Mètode | Què fa |
| --- | --- |
| `carregar()` | Dispara el GET de les receptes. |
| `reintentar()` | Torna a fer l'últim GET. El crida el botó Reintentar del banner. |
| `demanarReceptes()` | `GET http://localhost:3000/receptes`. La resposta passa per `adaptarReceptes`. |
| `obtenirReceptes()` | `GET /receptes` sense estat de càrrega. El fa servir el bloc de receptes relacionades del detall. |
| `obtenirRecepta(id)` | `GET /receptes/:id`. El fa servir la pàgina de detall. |
| `crearRecepta()` | `POST http://localhost:3000/receptes`. La resposta passa per `adaptarRecepta`. |
| `hiHaResultats(text)` | `GET /receptes` i comprova si el text surt al títol o a la descripció. El fa servir el validador asíncron del formulari de cerca. |

## Estats

`estat$` emet un objecte amb `carregant`, `error` i `receptes`.

- En començar la petició, `carregant` és `true`. La vista mostra «Carregant receptes...».
- Si va bé, `carregant` passa a `false` i `receptes` té la llista adaptada.
- Si l'API no respon, `error` és «No s'ha pogut carregar les receptes.» i la vista mostra el banner amb el botó Reintentar.

## switchMap

Està a `estat$`. Cada vegada que `carregar()` o `reintentar()` emeten, `switchMap` cancel·la el GET anterior i n'engega un de nou.
