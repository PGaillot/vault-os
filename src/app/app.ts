import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Button, HoverBorder, Spinner, Fieldset } from 'vault-lib';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Button, Spinner, HoverBorder, Fieldset],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('vault-os');
}
