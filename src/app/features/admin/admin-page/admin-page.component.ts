import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CATEGORIES_RECEPTA, CategoriaRecepta } from '../../../models/recepta.model';
import { AuthService } from '../../../services/auth.service';
import { ReceptesApiService } from '../../../services/receptes-api.service';

@Component({
  selector: 'app-admin-page',
  imports: [ReactiveFormsModule],
  templateUrl: './admin-page.component.html',
  styleUrl: './admin-page.component.scss'
})
export class AdminPageComponent {
  private readonly api = inject(ReceptesApiService);
  private readonly router = inject(Router);
  readonly auth = inject(AuthService);

  readonly categories = CATEGORIES_RECEPTA;
  readonly enviant = signal(false);
  readonly error = signal<string | null>(null);

  readonly formulari = inject(FormBuilder).nonNullable.group({
    titol: ['', [Validators.required, Validators.minLength(3)]],
    descripcio: ['', Validators.required],
    categoria: ['Entrants' as CategoriaRecepta],
    temps: [30, [Validators.required, Validators.min(1)]],
    ingredients: ['']
  });

  crear(): void {
    if (this.formulari.invalid) {
      this.formulari.markAllAsTouched();
      return;
    }

    const valors = this.formulari.getRawValue();
    this.enviant.set(true);
    this.error.set(null);

    this.api.crearRecepta({
      titol: valors.titol.trim(),
      descripcio: valors.descripcio.trim(),
      categoria: valors.categoria,
      dataCreacio: new Date().toISOString().slice(0, 10),
      tempsPreparacio: Number(valors.temps) || 0,
      destacada: false,
      ingredients: valors.ingredients
        .split(',')
        .map((ingredient) => ingredient.trim())
        .filter((ingredient) => ingredient.length > 0)
    }).subscribe({
      next: (recepta) => {
        this.enviant.set(false);
        this.router.navigate(['/receptes', recepta.id], { queryParams: { tab: 'descripcio' } });
      },
      error: () => {
        this.enviant.set(false);
        this.error.set('No s\'ha pogut crear la recepta. Comprova que l\'API està en marxa.');
      }
    });
  }
}
