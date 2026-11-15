import { DatePipe } from '@angular/common';
import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule, NgForm } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { CategoriaBadgeComponent } from './components/categoria-badge/categoria-badge.component';
import { ReceptaFiltersComponent } from './components/recepta-filters/recepta-filters.component';
import { ReceptaListComponent } from './components/recepta-list/recepta-list.component';
import { FiltresRecepta } from './models/filtres-recepta.model';
import { CATEGORIES_RECEPTA, CategoriaRecepta, Recepta } from './models/recepta.model';
import { ReceptesApiService } from './services/receptes-api.service';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    FormsModule,
    DatePipe,
    CategoriaBadgeComponent,
    ReceptaFiltersComponent,
    ReceptaListComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class App {
  private readonly api = inject(ReceptesApiService);
  private readonly cd = inject(ChangeDetectorRef);
  private filtres: FiltresRecepta = { text: '', categoria: '' };

  public nomApp = 'Receptari';
  readonly categories = CATEGORIES_RECEPTA;

  carregant = true;
  error: string | null = null;
  receptes: Recepta[] = [];
  receptesFiltrades: Recepta[] = [];
  receptaActual: Recepta | null = null;

  titolNou = '';
  descripcioNova = '';
  categoriaNova: CategoriaRecepta = 'Entrants';
  tempsNou = 30;

  constructor() {
    this.api.estat$.pipe(takeUntilDestroyed()).subscribe((estat) => {
      this.carregant = estat.carregant;
      this.error = estat.error;
      if (estat.carregant) {
        this.cd.markForCheck();
        return;
      }

      this.receptes = estat.receptes;
      this.receptesFiltrades = this.aplicarFiltres(estat.receptes);
      if (this.receptaActual && !estat.receptes.some((recepta) => recepta.id === this.receptaActual?.id)) {
        this.receptaActual = null;
      }
      this.cd.markForCheck();
    });

    this.api.carregar();
  }

  onFiltresAplicats(filtres: FiltresRecepta): void {
    this.filtres = filtres;
    this.receptesFiltrades = this.aplicarFiltres(this.receptes);
  }

  onReceptaSeleccionada(recepta: Recepta): void {
    this.receptaActual = recepta;
  }

  reintentar(): void {
    this.api.reintentar();
  }

  refrescar(): void {
    this.cd.markForCheck();
  }

  crearRecepta(form: NgForm): void {
    if (form.invalid) {
      return;
    }

    this.api.crearRecepta({
      titol: this.titolNou,
      descripcio: this.descripcioNova,
      categoria: this.categoriaNova,
      dataCreacio: new Date().toISOString().slice(0, 10),
      tempsPreparacio: Number(this.tempsNou) || 0,
      destacada: false,
      ingredients: []
    }).subscribe({
      next: () => {
        form.resetForm({
          titol: '',
          descripcio: '',
          categoria: 'Entrants',
          temps: 30
        });
        this.api.carregar();
      },
      error: () => {
        this.carregant = false;
        this.error = 'No s\'ha pogut crear la recepta.';
      }
    });
  }

  private aplicarFiltres(receptes: Recepta[]): Recepta[] {
    const text = this.filtres.text.toLowerCase();

    return receptes.filter((recepta) => {
      const coincideixText =
        !text ||
        recepta.titol.toLowerCase().includes(text) ||
        recepta.descripcio.toLowerCase().includes(text);
      const coincideixCategoria = !this.filtres.categoria || recepta.categoria === this.filtres.categoria;
      return coincideixText && coincideixCategoria;
    });
  }
}
