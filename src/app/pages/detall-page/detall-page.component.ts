import { DatePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { catchError, map, of, startWith, switchMap } from 'rxjs';
import { CategoriaBadgeComponent } from '../../components/categoria-badge/categoria-badge.component';
import { ReceptesRelacionadesComponent } from '../../components/receptes-relacionades/receptes-relacionades.component';
import { Recepta } from '../../models/recepta.model';
import { ReceptesApiService } from '../../services/receptes-api.service';

type Pestanya = 'descripcio' | 'ingredients' | 'dades';

interface EstatDetall {
  carregant: boolean;
  recepta: Recepta | null;
  error: string | null;
}

@Component({
  selector: 'app-detall-page',
  imports: [RouterLink, DatePipe, CategoriaBadgeComponent, ReceptesRelacionadesComponent],
  templateUrl: './detall-page.component.html',
  styleUrl: './detall-page.component.scss'
})
export class DetallPageComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly api = inject(ReceptesApiService);

  readonly pestanyes: { id: Pestanya; text: string }[] = [
    { id: 'descripcio', text: 'Descripció' },
    { id: 'ingredients', text: 'Ingredients' },
    { id: 'dades', text: 'Dades' }
  ];

  readonly estat = toSignal(
    this.route.paramMap.pipe(
      map((params) => Number(params.get('id'))),
      switchMap((id) => this.carregar(id))
    ),
    { initialValue: { carregant: true, recepta: null, error: null } as EstatDetall }
  );

  readonly pestanya = toSignal(
    this.route.queryParamMap.pipe(map((params) => this.llegirPestanya(params.get('tab')))),
    { initialValue: 'descripcio' as Pestanya }
  );

  tornar(): void {
    this.router.navigate(['/receptes']);
  }

  private carregar(id: number) {
    if (!Number.isInteger(id) || id <= 0) {
      return of<EstatDetall>({ carregant: false, recepta: null, error: 'L\'identificador de la recepta no és vàlid.' });
    }

    return this.api.obtenirRecepta(id).pipe(
      map((recepta): EstatDetall => ({ carregant: false, recepta, error: null })),
      startWith<EstatDetall>({ carregant: true, recepta: null, error: null }),
      catchError(() => of<EstatDetall>({ carregant: false, recepta: null, error: 'No s\'ha trobat cap recepta amb aquest identificador.' }))
    );
  }

  private llegirPestanya(valor: string | null): Pestanya {
    return this.pestanyes.find((p) => p.id === valor)?.id ?? 'descripcio';
  }
}
