import { Component, ElementRef, inject, signal, viewChild } from '@angular/core';
import { PokemonListStore } from '../../store/pokemon-list-store';
import { Pokemon } from '../../interfaces/pokemon-list.interface';
import { CapitalizePipe } from "../../pipes/capitalize.pipe";
import { PokemonCardComponent } from "./components/pokemon-card.component/pokemon-card.component";
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-pokemon-list',
  imports: [CapitalizePipe, PokemonCardComponent],
  templateUrl: './pokemon-list.component.html'
})
export default class PokemonListComponent {
  store = inject(PokemonListStore)
  pokemonSelected = signal<string | undefined>(undefined);
  toastrService = inject(ToastrService)

  nextOrPrevPage(nextOrPrev: number) {
    this.store.changePage(this.store.currentPage() + nextOrPrev)
  }

  changePage(event: KeyboardEvent) {
    if (event.key === 'Enter') {
      let page = parseInt((event.target as HTMLInputElement).value);

      //Si queremos ir a la misma página, no hacemos nada y le avisamos
      if (page === this.store.currentPage()){
        this.toastrService.warning(`Ya se encuentra en la página ${page}`, "¡Atención!")
        return;
      }

      //Si quiere ir a una página que no existe, no hacemos nada y le avisamos.
      if (page <= 0 || page > this.store.totalPages()) {
        this.toastrService.warning("La página no existe", "¡Atención!")
        return
      }

      this.store.changePage(page);
    }

  }

  buscarPokemon(event: KeyboardEvent) {
    if (event.key === 'Enter') {
      let pokemonName = (event.target as HTMLInputElement).value;
      this.viewPokemon(pokemonName)
    }
  }

  selectLimit(limit: string) {
    this.store.changeLimit(parseInt(limit));
  }

  viewPokemon(pokemonName: string) {
    this.store.loadPokemon(pokemonName);
    this.pokemonSelected.set(pokemonName);
  }
}
