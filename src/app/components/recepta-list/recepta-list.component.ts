import { ScrollingModule } from '@angular/cdk/scrolling';
import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { Recepta } from '../../models/recepta.model';
import { ReceptaCardComponent } from '../recepta-card/recepta-card.component';

@Component({
  selector: 'app-recepta-list',
  imports: [ScrollingModule, ReceptaCardComponent],
  templateUrl: './recepta-list.component.html',
  styleUrl: './recepta-list.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ReceptaListComponent {
  @Input({ required: true }) receptes!: Recepta[];
  @Output() receptaSeleccionada = new EventEmitter<Recepta>();

  perId(_index: number, recepta: Recepta): number {
    return recepta.id;
  }

  onSeleccionar(recepta: Recepta): void {
    this.receptaSeleccionada.emit(recepta);
  }
}
