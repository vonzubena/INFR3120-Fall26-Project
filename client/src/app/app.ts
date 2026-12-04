import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './Partials/header/header';
import { MainNav } from './Partials/main-nav/main-nav';
import { Footer } from './Partials/footer/footer';

@Component({
  imports: [RouterOutlet, Header, MainNav, Footer],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Trades');
}