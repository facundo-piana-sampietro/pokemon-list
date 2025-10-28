import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { PokemonList } from '../interfaces/pokemon-list.interface';
import { PokemonData } from '../interfaces/pokemon-data.interface';

@Injectable({
  providedIn: 'root'
})
export class PokemonService {

  #http = inject(HttpClient);

  getWithPagination = (limit: number, offset: number) => this.#http.get<PokemonList>(`https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`)

  getPokemon = (pokemonName: string) => this.#http.get<PokemonData>(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`)
}
