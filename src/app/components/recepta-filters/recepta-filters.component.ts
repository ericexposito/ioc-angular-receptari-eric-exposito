import { ChangeDetectorRef, Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { Observable, catchError, map, of, switchMap, timer } from 'rxjs';
import { CATEGORIES_RECEPTA, CategoriaRecepta } from '../../models/recepta.model';
import { FiltresRecepta } from '../../models/filtres-recepta.model';
import { ReceptesApiService } from '../../services/receptes-api.service';

const CLAU_HISTORIAL = 'receptari-cerques';

@Component({
  selector: 'app-recepta-filters',
  imports: [ReactiveFormsModule],
  templateUrl: './recepta-filters.component.html',
  styleUrl: './recepta-filters.component.scss'
})
export class ReceptaFiltersComponent {
  private readonly api = inject(ReceptesApiService);
  private readonly cd = inject(ChangeDetectorRef);

  readonly categories = CATEGORIES_RECEPTA;
  historial: string[] = [];

  readonly formulari = inject(FormBuilder).nonNullable.group({
    text: ['', {
      validators: [Validators.minLength(3)],
      asyncValidators: [(control: AbstractControl) => this.teResultats(control)]
    }],
    categoria: ['' as CategoriaRecepta | '']
  });

  @Input() set filtres(valor: FiltresRecepta) {
    this.formulari.patchValue(valor);
  }

  @Output() filtresAplicats = new EventEmitter<FiltresRecepta>();

  constructor() {
    this.historial = this.llegirHistorial();
    this.formulari.statusChanges.pipe(takeUntilDestroyed()).subscribe(() => this.cd.markForCheck());
  }

  cercar(): void {
    if (this.formulari.invalid || this.formulari.pending) {
      this.formulari.markAllAsTouched();
      return;
    }

    const text = this.formulari.controls.text.value.trim();
    if (text.length >= 3) {
      this.desarHistorial(text);
    }
    this.emetre(text);
  }

  restablir(): void {
    this.formulari.reset({ text: '', categoria: '' });
    this.emetre('');
  }

  recuperar(terme: string): void {
    this.formulari.controls.text.setValue(terme);
    this.formulari.controls.text.markAsTouched();
    this.emetre(terme);
  }

  private emetre(text: string): void {
    this.filtresAplicats.emit({
      text,
      categoria: this.formulari.controls.categoria.value
    });
  }

  private teResultats(control: AbstractControl): Observable<ValidationErrors | null> {
    const text = String(control.value ?? '').trim();
    if (text.length < 3) {
      return of(null);
    }

    return timer(400).pipe(
      switchMap(() => this.api.hiHaResultats(text)),
      map((hiHa) => (hiHa ? null : { senseResultats: true })),
      catchError(() => of(null))
    );
  }

  private llegirHistorial(): string[] {
    try {
      const guardat = localStorage.getItem(CLAU_HISTORIAL);
      const llista = guardat ? JSON.parse(guardat) : [];
      return Array.isArray(llista) ? llista.filter((terme) => typeof terme === 'string') : [];
    } catch {
      return [];
    }
  }

  private desarHistorial(text: string): void {
    if (this.historial[0]?.toLowerCase() === text.toLowerCase()) {
      return;
    }

    this.historial = [text, ...this.historial].slice(0, 5);
    try {
      localStorage.setItem(CLAU_HISTORIAL, JSON.stringify(this.historial));
    } catch {
      this.historial = this.historial.slice(1);
    }
  }
}
