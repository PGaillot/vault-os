import { HttpClient } from '@angular/common/http';
import { Component, computed, effect, inject, Signal, signal, WritableSignal } from '@angular/core';
import {
  Taskbar,
  SystemIcon,
  VaultApplication,
  TaskbarItem,
  SystemWindow,
  Spinner,
  VaultFolder,
  VaultFile,
} from 'vault-lib';
import { SystemService } from './services/system-service';

@Component({
  selector: 'app-root',
  imports: [Taskbar, SystemIcon, SystemWindow],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('vault-os');
  private readonly systemService: SystemService = inject(SystemService);
  desktopOpenApplications: WritableSignal<(VaultFolder | VaultFile)[]> = signal([]);
  desktopConfig = signal<VaultFolder>(this.systemService.desktop);

  taskbarItems: Signal<TaskbarItem[]> = computed<TaskbarItem[]>(() =>
    this.desktopOpenApplications().map((element: VaultFolder | VaultFile, index: number) => ({
      application:
        element.type === 'application'
          ? element.appliaction
          : { name: element.name, id: element.name + '-' + index, icon: 'folder' },
    })),
  );

  openElement(element: VaultFolder | VaultFile): void {
    this.desktopOpenApplications.update(() => [
      ...this.desktopOpenApplications(),
      { ...element, id: 'application-' + this.desktopOpenApplications().length },
    ]);
  }

  closeApp(element: VaultFolder | VaultFile): void {
    this.desktopOpenApplications.update(() =>
      this.desktopOpenApplications().filter(
        (el: VaultFolder | VaultFile) => JSON.stringify(element) !== JSON.stringify(el),
      ),
    );
  }

  getVaultAppplication(element: VaultFolder | VaultFile, index?: number): VaultApplication {
    if (element.type === 'application') return element.appliaction;
    return { name: element.name, id: element.name + index, icon: 'folder' };
  }

  constructor() {
    effect(() => {
      console.log(this.desktopConfig());
    });
  }
}
