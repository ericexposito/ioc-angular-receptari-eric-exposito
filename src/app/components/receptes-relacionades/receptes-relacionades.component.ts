import { ChangeDetectionStrategy, Component, Input, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { catchError, of } from 'rxjs';
import { Recepta } from '../../models/recepta.model';
import { ReceptesApiService } from '../../services/receptes-api.service';

@Component({
  selector: 'app-receptes-relacionades',
  imports: [RouterLink],
  templateUrl: './receptes-relacionades.component.html',
  styleUrl: './receptes-relacionades.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ReceptesRelacionadesComponent {
  private readonly api = inject(ReceptesApiService);
  private readonly actual = signal<Recepta | null>(null);

  @Input({ required: true }) set recepta(valor: Recepta) {
    this.actual.set(valor);
  }

  private readonly totes = toSignal(
    this.api.obtenirReceptes().pipe(catchError(() => of([] as Recepta[]))),
    { initialValue: [] as Recepta[] }
  );

  readonly categoria = computed(() => this.actual()?.categoria ?? '');

  readonly relacionades = computed(() => {
    const actual = this.actual();
    if (!actual) {
      return [];
    }
    return this.totes()
      .filter((r) => r.categoria === actual.categoria && r.id !== actual.id)
      .slice(0, 4);
  });
}
