import { PokemonList } from "../interfaces/pokemon-list.interface";
import { patchState, signalStore, withComputed, withHooks, withMethods, withState } from "@ngrx/signals";
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { PokemonService } from "../services/pokemon.service";
import { computed, inject } from "@angular/core";
import { debounceTime, pipe, switchMap, tap } from "rxjs";
import { tapResponse } from '@ngrx/operators';
import { PokemonData } from "../interfaces/pokemon-data.interface";

type PokemonListState = {
    pokemonList: PokemonList;
    pokemonSelected: PokemonData | undefined
    limit: number;
    offset: number;
    loadingListState: 'Loading' | 'Loaded' | 'Error';
    loadingPokemonState: 'Loading' | 'Loaded' | 'Error';
}

const initialState: PokemonListState = {
    pokemonList: {
        count: 0,
        results: []
    },
    limit: 10, //--> cantidad de pokemones
    offset: 0, //--> desde que pokemon busco
    loadingListState: 'Loading',
    loadingPokemonState: "Loaded",
    pokemonSelected: undefined
};

export const PokemonListStore = signalStore(
    { providedIn: 'root' },
    withState(initialState),
    withComputed((state) => ({
        getPokemons: computed(() => state.pokemonList().results),
        totalPages: computed(() => Math.ceil(state.pokemonList.count() / state.limit())),
        currentPage: computed(() => Math.floor(state.offset() / state.limit()) + 1),
        isListLoaded: computed(() => state.loadingListState() === 'Loaded'),
        isListError: computed(() => state.loadingListState() === 'Error'),
        isPokemonLoaded: computed(() => state.loadingPokemonState() === 'Loaded'),
        isPokemonError: computed(() => state.loadingPokemonState() === 'Error'),
        isPokemonLoading: computed(() => state.loadingPokemonState() === 'Loading'),
        pokemonImage: computed(() => state.pokemonSelected()?.sprites.front_default ?? ''),
        pokemonType: computed(() => state.pokemonSelected()?.types[0].type.name ?? "Tipo no encontrado"),
        pokemonMainMove: computed(() => state.pokemonSelected()?.moves[0]?.move.name ?? "Movimiento no encontrado"),


    })),
    withMethods((store, pokemonService = inject(PokemonService)) => ({
        loadWithPagination: rxMethod(
            pipe(
                tap(() => patchState(store, { loadingListState: "Loading" })),
                debounceTime(500),
                switchMap(() => {
                    return pokemonService.getWithPagination(store.limit(), store.offset()).pipe(
                        tapResponse({
                            next: (pokemonList) => {
                                patchState(store, { pokemonList, loadingListState: 'Loaded' })

                            },
                            error: () => {
                                patchState(store, { loadingListState: 'Error' })
                            },
                        })
                    )
                })
            )
        ),
        changePage(page: number) {
            const totalPages = store.totalPages(); 
            const limit = store.limit();


            const validPage = Math.min(Math.max(page, 1), totalPages);

            const newOffset = (validPage - 1) * limit;
            patchState(store, { offset: newOffset });
            this.loadWithPagination(null)

        },
        changeLimit(limit: number){
            patchState(store, { limit, offset: 0 });
            this.loadWithPagination(null)
        },
        loadPokemon: rxMethod<string>(
            pipe(
                tap(() => patchState(store, { loadingPokemonState: "Loading" })),
                debounceTime(500),
                switchMap((pokemonNumber) => {
                    return pokemonService.getPokemon(pokemonNumber).pipe(
                        tapResponse({
                            next: (pokemonSelected) => {
                                patchState(store, { pokemonSelected, loadingPokemonState: 'Loaded' })

                            },
                            error: () => {
                                patchState(store, { loadingPokemonState: 'Error' })
                            },
                        })
                    )
                })
            )
        ),

    })),
    withHooks({
        onInit(store) {
            store.loadWithPagination(null);
        }
    })

)


