import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { CATEGORIES_RECEPTA, CategoriaRecepta } from '../../models/recepta.model';
import { ReceptesApiService } from '../../services/receptes-api.service';

interface TotalCategoria {
  categoria: CategoriaRecepta;
  total: number;
}

@Component({
  selector: 'app-estadistiques-page',
  templateUrl: './estadistiques-page.component.html',
  styleUrl: './estadistiques-page.component.scss'
})
export class EstadistiquesPageComponent {
  private readonly api = inject(ReceptesApiService);
  private readonly cd = inject(ChangeDetectorRef);

  carregant = true;
  error: string | null = null;
  total = 0;
  destacades = 0;
  perCategoria: TotalCategoria[] = [];

  constructor() {
    this.api.estat$.pipe(takeUntilDestroyed()).subscribe((estat) => {
      this.carregant = estat.carregant;
      this.error = estat.error;
      this.total = estat.receptes.length;
      this.destacades = estat.receptes.filter((recepta) => recepta.destacada).length;
      this.perCategoria = CATEGORIES_RECEPTA.map((categoria) => ({
        categoria,
        total: estat.receptes.filter((recepta) => recepta.categoria === categoria).length
      }));
      this.cd.markForCheck();
    });

    this.api.carregar();
  }
}
