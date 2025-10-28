import { ChangeDetectionStrategy, Component, inject, input, effect, signal } from '@angular/core';
import { CapitalizePipe } from "../../../../pipes/capitalize.pipe";
import { PokemonListStore } from '../../../../store/pokemon-list-store';
import { pokemonTypeClass } from '../../../../utils/types-utils';

@Component({
  selector: 'pokemon-card',
  imports: [CapitalizePipe],
  templateUrl: './pokemon-card.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PokemonCardComponent {

  constructor(){
    //Cuando el pokemon esté cargando, ponemos el mensaje de error en falso.
    effect(() => {
      if (this.store.isPokemonLoading()){
        this.imageError.set(false);
      }
    });
  }

  store = inject(PokemonListStore);
  pokemonName = input<string | undefined>();
  imageError = signal<boolean>(false);

  cardClass(type: string) {
    return pokemonTypeClass(type);
  }

}
