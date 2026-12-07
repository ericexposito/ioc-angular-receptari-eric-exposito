import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, Subject, catchError, map, of, startWith, switchMap } from 'rxjs';
import { adaptarRecepta, adaptarReceptes } from '../adapters/recepta.adapter';
import { API_URL } from '../api-url';
import { ReceptaApi } from '../models/recepta-api.model';
import { Recepta } from '../models/recepta.model';

export interface EstatReceptes {
  carregant: boolean;
  error: string | null;
  receptes: Recepta[];
}

@Injectable({ providedIn: 'root' })
export class ReceptesApiService {
  private readonly http = inject(HttpClient);
  private readonly recarrega$ = new Subject<void>();

  readonly estat$ = this.recarrega$.pipe(
    switchMap(() => this.demanarReceptes())
  );

  carregar(): void {
    this.recarrega$.next();
  }

  reintentar(): void {
    this.recarrega$.next();
  }

  hiHaResultats(text: string): Observable<boolean> {
    const net = text.trim().toLowerCase();
    return this.http.get<ReceptaApi[]>(`${API_URL}/receptes`).pipe(
      map((receptes) => receptes.some((recepta) =>
        recepta.titol.toLowerCase().includes(net) ||
        recepta.descripcio.toLowerCase().includes(net)
      ))
    );
  }

  obtenirReceptes(): Observable<Recepta[]> {
    return this.http.get<ReceptaApi[]>(`${API_URL}/receptes`).pipe(
      map((receptes) => adaptarReceptes(receptes))
    );
  }

  obtenirRecepta(id: number): Observable<Recepta> {
    return this.http.get<ReceptaApi>(`${API_URL}/receptes/${id}`).pipe(
      map((recepta) => adaptarRecepta(recepta))
    );
  }

  crearRecepta(dades: Omit<ReceptaApi, 'id'>): Observable<Recepta> {
    return this.http.post<ReceptaApi>(`${API_URL}/receptes`, dades).pipe(
      map((recepta) => adaptarRecepta(recepta))
    );
  }

  private demanarReceptes(): Observable<EstatReceptes> {
    return this.http.get<ReceptaApi[]>(`${API_URL}/receptes`).pipe(
      map((receptes) => ({
        carregant: false,
        error: null,
        receptes: adaptarReceptes(receptes)
      })),
      startWith({ carregant: true, error: null, receptes: [] }),
      catchError(() => of({
        carregant: false,
        error: 'No s\'ha pogut carregar les receptes.',
        receptes: []
      }))
    );
  }
}
