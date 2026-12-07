import { Component, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { map } from 'rxjs';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login-page',
  imports: [ReactiveFormsModule],
  templateUrl: './login-page.component.html',
  styleUrl: './login-page.component.scss'
})
export class LoginPageComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  readonly auth = inject(AuthService);

  readonly error = signal<string | null>(null);
  readonly returnUrl = toSignal(
    this.route.queryParamMap.pipe(map((params) => this.netejarUrl(params.get('returnUrl')))),
    { initialValue: '/receptes' }
  );

  readonly formulari = inject(FormBuilder).nonNullable.group({
    usuari: ['', Validators.required],
    contrasenya: ['', Validators.required]
  });

  entrar(): void {
    if (this.formulari.invalid) {
      this.formulari.markAllAsTouched();
      return;
    }

    const { usuari, contrasenya } = this.formulari.getRawValue();
    if (!this.auth.entra(usuari, contrasenya)) {
      this.error.set('Usuari o contrasenya incorrectes.');
      this.formulari.controls.contrasenya.reset();
      return;
    }

    this.error.set(null);
    this.continuar();
  }

  continuar(): void {
    this.router.navigateByUrl(this.returnUrl());
  }

  private netejarUrl(url: string | null): string {
    // només URLs internes, per evitar redireccions a altres webs
    if (url && url.startsWith('/') && !url.startsWith('//')) {
      return url;
    }
    return '/receptes';
  }
}
