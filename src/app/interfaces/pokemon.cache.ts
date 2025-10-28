import { PokemonList } from "./pokemon-list.interface";

export interface PokemonCache {
    limit: number;
    offset: number;
    pokemonList:  PokemonList;
}