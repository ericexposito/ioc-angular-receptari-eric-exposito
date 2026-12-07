import { Injectable, computed, signal } from '@angular/core';

export interface Usuari {
  nom: string;
}

// credencials simulades (no hi ha backend d'autenticació)
const USUARI_VALID = 'admin';
const CONTRASENYA_VALIDA = 'receptari';
const CLAU_SESSIO = 'receptari-usuari';

@Injectable({ providedIn: 'root' })
export class AuthService {
  readonly usuari = signal<Usuari | null>(this.llegirSessio());
  readonly autenticat = computed(() => this.usuari() !== null);

  entra(nom: string, contrasenya: string): boolean {
    if (nom.trim() !== USUARI_VALID || contrasenya !== CONTRASENYA_VALIDA) {
      return false;
    }

    const usuari: Usuari = { nom: nom.trim() };
    this.usuari.set(usuari);
    sessionStorage.setItem(CLAU_SESSIO, JSON.stringify(usuari));
    return true;
  }

  tanca(): void {
    this.usuari.set(null);
    sessionStorage.removeItem(CLAU_SESSIO);
  }

  private llegirSessio(): Usuari | null {
    try {
      const guardat = sessionStorage.getItem(CLAU_SESSIO);
      return guardat ? JSON.parse(guardat) : null;
    } catch {
      return null;
    }
  }
}
