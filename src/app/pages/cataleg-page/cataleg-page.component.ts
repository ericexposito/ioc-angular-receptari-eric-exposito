import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { map } from 'rxjs';
import { ReceptaFiltersComponent } from '../../components/recepta-filters/recepta-filters.component';
import { ReceptaListComponent } from '../../components/recepta-list/recepta-list.component';
import { FiltresRecepta } from '../../models/filtres-recepta.model';
import { CATEGORIES_RECEPTA, CategoriaRecepta, Recepta } from '../../models/recepta.model';
import { ReceptesApiService } from '../../services/receptes-api.service';

@Component({
  selector: 'app-cataleg-page',
  imports: [ReceptaFiltersComponent, ReceptaListComponent],
  templateUrl: './cataleg-page.component.html',
  styleUrl: './cataleg-page.component.scss'
})
export class CatalegPageComponent {
  private readonly api = inject(ReceptesApiService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  readonly estat = toSignal(this.api.estat$, {
    initialValue: { carregant: true, error: null, receptes: [] }
  });

  readonly filtres = toSignal(
    this.route.queryParamMap.pipe(
      map((params): FiltresRecepta => ({
        text: params.get('q') ?? '',
        categoria: this.llegirCategoria(params.get('categoria'))
      }))
    ),
    { initialValue: { text: '', categoria: '' } as FiltresRecepta }
  );

  readonly receptesFiltrades = computed(() => {
    const { text, categoria } = this.filtres();
    const cerca = text.trim().toLowerCase();

    return this.estat().receptes.filter((recepta) => {
      const coincideixText =
        !cerca ||
        recepta.titol.toLowerCase().includes(cerca) ||
        recepta.descripcio.toLowerCase().includes(cerca);
      const coincideixCategoria = !categoria || recepta.categoria === categoria;
      return coincideixText && coincideixCategoria;
    });
  });

  constructor() {
    this.api.carregar();
  }

  onFiltresAplicats(filtres: FiltresRecepta): void {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {
        q: filtres.text || null,
        categoria: filtres.categoria || null
      },
      queryParamsHandling: 'merge'
    });
  }

  onReceptaSeleccionada(recepta: Recepta): void {
    this.router.navigate(['/receptes', recepta.id], { queryParams: { tab: 'descripcio' } });
  }

  reintentar(): void {
    this.api.reintentar();
  }

  private llegirCategoria(valor: string | null): CategoriaRecepta | '' {
    return CATEGORIES_RECEPTA.find((categoria) => categoria === valor) ?? '';
  }
}
