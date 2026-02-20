import { Component, computed, effect, Signal, signal, WritableSignal } from '@angular/core';
import { Taskbar, SystemIcon, VaultApplication, TaskbarItem, SystemWindow } from 'vault-lib';

@Component({
  selector: 'app-root',
  imports: [Taskbar, SystemIcon, SystemWindow],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('vault-os');

  desktopOpenApplications: WritableSignal<VaultApplication[]> = signal([]);

  taskbarItems: Signal<TaskbarItem[]> = computed<TaskbarItem[]>(() =>
    this.desktopOpenApplications().map((application: VaultApplication) => ({
      application: application,
    })),
  );

  VSCODE: VaultApplication = {
    name: 'VsCode',
    icon: 'vsCode',
    id: 'INIT-ID',
  };

  DISCORD: VaultApplication = {
    name: 'Discord',
    icon: 'discord',
    id: 'INIT-ID',
  };

  openApp(application: VaultApplication): void {
    this.desktopOpenApplications.update(() => [
      ...this.desktopOpenApplications(),
      { ...application, id: 'vsCode-' + this.desktopOpenApplications().length },
    ]);
  }

  closeApp(application: VaultApplication): void {
    this.desktopOpenApplications.update(() =>
      this.desktopOpenApplications().filter((app: VaultApplication) => app.id !== application.id),
    );
  }

  constructor() {
    effect(() => {
      console.log(this.taskbarItems());
    });
  }
}
