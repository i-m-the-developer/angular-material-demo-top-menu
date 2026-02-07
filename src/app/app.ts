import { Component, signal } from '@angular/core';
import { NavigationMenu } from './shared/navigation-menu/navigation-menu/navigation-menu';

@Component({
  selector: 'app-root',
  imports: [NavigationMenu],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('angular-material-demo-top-menu');
}
