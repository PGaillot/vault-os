import { effect, Injectable, signal, WritableSignal } from '@angular/core';
import { INITIAL_SYSTEM_CONFIG } from '../../system';
import { VaultFolder } from 'vault-lib';

@Injectable({
  providedIn: 'root',
})
export class SystemService {
  private _config: WritableSignal<VaultFolder> = signal<VaultFolder>(INITIAL_SYSTEM_CONFIG);
  protected localKey: string = 'vault-config';

  constructor() {
    const localConfigRaw: string | null = localStorage.getItem(this.localKey);
    console.log('localConfig :', localConfigRaw);

    effect(() => {
      localStorage.setItem(this.localKey, JSON.stringify(this._config()));
    });
  }

  updateConfig(config: VaultFolder): void {
    if (config.id !== 'system-c')
      throw new Error(`${config.id} is not e correct config, the root element as not system-c id.`);
    this._config.set(config);
  }

  getFolder(id: string): VaultFolder | undefined {
    function search(folder: VaultFolder): VaultFolder | undefined {
      if (folder.id === id) return folder;
      if (!folder.content) return undefined;
      for (const item of folder.content) {
        if (typeof item === 'object' && item !== null && 'id' in item) {
          if ('content' in item) {
            const found = search(item as VaultFolder);
            if (found) return found;
          } else if ((item as { id: string }).id === id) {
            throw new Error(`L'élément avec l'id "${id}" existe mais n'est pas un dossier.`);
          }
        }
      }
      return undefined;
    }
    return search(this.config);
  }

  get config(): VaultFolder {
    return this._config();
  }

  get desktop(): VaultFolder {
    const desktop: VaultFolder | undefined = this.getFolder('system-desktop');
    if (!desktop) throw new Error('Desktop was not find in SystemConfig.');
    return desktop;
  }
}
