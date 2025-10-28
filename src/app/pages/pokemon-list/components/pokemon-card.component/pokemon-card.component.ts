import { ChangeDetectionStrategy, Component, inject, input, OnInit, signal } from '@angular/core';
import { CapitalizePipe } from "../../../../pipes/capitalize.pipe";
import { PokemonListStore } from '../../../../store/pokemon-list-store';
import { Pokemon } from '../../../../interfaces/pokemon-list.interface';

@Component({
  selector: 'pokemon-card',
  imports: [CapitalizePipe],
  templateUrl: './pokemon-card.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PokemonCardComponent{ 

  store = inject(PokemonListStore);
  errorImage = signal(false)
  pokemonName = input<string | undefined>();

}
