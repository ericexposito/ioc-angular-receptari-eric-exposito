import { Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { AuthService } from './services/auth.service';

interface Molla {
  etiqueta: string;
  url: string;
}

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class App {
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  readonly auth = inject(AuthService);

  public nomApp = 'Receptari';
  readonly molles = signal<Molla[]>([]);

  constructor() {
    this.router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      takeUntilDestroyed()
    ).subscribe(() => this.molles.set(this.construirMolles()));
  }

  tancarSessio(): void {
    this.auth.tanca();
    if (this.router.url.startsWith('/admin')) {
      this.router.navigateByUrl('/receptes');
    }
  }

  private construirMolles(): Molla[] {
    const molles: Molla[] = [{ etiqueta: 'Inici', url: '/' }];
    let url = '';
    let actual = this.route.root;

    while (actual.firstChild) {
      actual = actual.firstChild;
      const segments = actual.snapshot.url.map((segment) => segment.path).join('/');
      if (segments) {
        url += `/${segments}`;
      }

      const etiqueta = actual.snapshot.data['breadcrumb'];
      if (etiqueta && molles[molles.length - 1].etiqueta !== etiqueta) {
        molles.push({ etiqueta, url });
      }
    }

    return molles;
  }
}
