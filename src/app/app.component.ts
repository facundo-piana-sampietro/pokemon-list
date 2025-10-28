import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PokemonListStore } from './store/pokemon-list-store';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'pokemon-list';
    readonly store = inject(PokemonListStore);
}
