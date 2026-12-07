# Navegació i arquitectura

## Mapa de rutes

Fitxer: `src/app/app.routes.ts`

| Ruta | Component o secció | Protecció | Funcionalitat |
| --- | --- | --- | --- |
| `/` | — | No | Redirigeix a `/receptes`. |
| `/receptes` | `CatalegPageComponent` (lazy) | No | Llistat amb cerca i filtre. Els filtres es guarden a la URL (`?q=...&categoria=...`). |
| `/receptes/:id` | `DetallPageComponent` (lazy) | No | Detall d'una recepta. Pestanyes amb `?tab=descripcio`, `?tab=ingredients` o `?tab=dades`. |
| `/estadistiques` | `EstadistiquesPageComponent` (lazy) | No | Totals de receptes per categoria. |
| `/login` | `LoginPageComponent` (lazy) | No | Inici de sessió simulat. Llegeix `returnUrl`. |
| `/admin` | Secció `features/admin` (`loadChildren`) | Sí, `authGuard` | Redirigeix a `/admin/nova`. |
| `/admin/nova` | `AdminPageComponent` (lazy) | Sí, `authGuard` | Formulari per crear una recepta (POST a l'API). |
| `**` | — | No | Ruta comodí, redirigeix a `/receptes`. |

## Paràmetres i queryParams

- `pages/detall-page/detall-page.component.ts`: llegeix `id` amb `ActivatedRoute.paramMap` i la pestanya amb `queryParamMap`. Fa servir l'observable i no el snapshot perquè, des de les receptes relacionades, es passa d'un detall a un altre sense destruir el component.
- `pages/cataleg-page/cataleg-page.component.ts`: llegeix `q` i `categoria` de `queryParamMap`. Quan s'apliquen filtres, fa `router.navigate([], { queryParams })`. Si es recarrega la pàgina o es fa enrere, el formulari i el llistat es recuperen de la URL.
- Si la pestanya no és vàlida es mostra `descripcio`. Si l'id no existeix es mostra un missatge d'error.

## Navegació programàtica (Router)

- `cataleg-page.component.ts`: aplicar filtres i botó «Veure detall» de la targeta.
- `detall-page.component.ts`: botó «Torna a les receptes».
- `login-page.component.ts`: després d'entrar, `navigateByUrl(returnUrl)`.
- `admin-page.component.ts`: després de crear una recepta, va al seu detall.
- `app.component.ts`: en tancar sessió des de `/admin`, torna a `/receptes`.

## Autenticació simulada

- Servei: `src/app/services/auth.service.ts`. Guarda l'usuari en un `signal` i el desa a `sessionStorage` perquè no es perdi en recarregar.
- Guard: `src/app/guards/auth.guard.ts`. És un `CanActivateFn`. Si no hi ha sessió retorna un `UrlTree` cap a `/login?returnUrl=<ruta original>`.
- Credencials de prova: usuari `admin`, contrasenya `receptari`.
- El login només accepta `returnUrl` que comencin per `/` (rutes internes).

## Lazy loading i preloading

- Totes les pàgines es carreguen amb `loadComponent`.
- La secció d'administració es carrega amb `loadChildren` des de `features/admin/admin.routes.ts`.
- A `app.config.ts` hi ha `provideRouter(routes, withPreloading(PreloadAllModules))`: la primera pàgina carrega ràpid i la resta de chunks es baixen en segon pla.

## Mapa de carpetes

```
src/app/
├── adapters/          adaptador de la resposta de l'API al model
├── components/        components de presentació (targeta, llista, filtres, badge, relacionades)
├── features/
│   └── admin/         secció lazy amb les seves rutes (admin.routes.ts) i pàgina
├── guards/            authGuard
├── models/            interfícies i dades mock
├── pages/             pàgines enllaçades des del router (catàleg, detall, estadístiques, login)
├── services/          ReceptesApiService i AuthService
├── app.component.*    capçalera, menú, fil d'Ariadna i router-outlet
├── app.config.ts      provideRouter + preloading
└── app.routes.ts      mapa de rutes
```

Decisions:

- Les pàgines fan de contenidor: llegeixen la ruta, criden els serveis i passen dades als components.
- Els components de `components/` no injecten el router; reben `@Input` i emeten `@Output`.
- L'administració és una secció a part (`features/admin`) perquè només hi entra l'usuari autenticat i no cal baixar-la amb la càrrega inicial.
