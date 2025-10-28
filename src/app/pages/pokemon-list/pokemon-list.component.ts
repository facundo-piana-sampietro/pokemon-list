import { Component, ElementRef, inject, signal, viewChild } from '@angular/core';
import { PokemonListStore } from '../../store/pokemon-list-store';
import { Pokemon } from '../../interfaces/pokemon-list.interface';
import { CapitalizePipe } from "../../pipes/capitalize.pipe";
import { PokemonCardComponent } from "./components/pokemon-card.component/pokemon-card.component";

@Component({
  selector: 'app-pokemon-list',
  imports: [CapitalizePipe, PokemonCardComponent],
  templateUrl: './pokemon-list.component.html'
})
export default class PokemonListComponent {
  store = inject(PokemonListStore)
  pokemonSelected = signal<Pokemon | undefined>(undefined);

  nextOrPrevPage(nextOrPrev: number){
    this.store.changePage(this.store.currentPage() + nextOrPrev)
  }

  changePage(event: KeyboardEvent) {

  if (event.key === 'Enter') {
    const value = (event.target as HTMLInputElement).value;
    console.log(value);
  }

}

  selectLimit(limit: string){
    this.store.changeLimit(parseInt(limit));
  }

  viewPokemon(pokemon: Pokemon){
    this.store.loadPokemon(pokemon.name);
    this.pokemonSelected.set(pokemon);
  }
}
