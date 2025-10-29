import { PokemonList } from "../interfaces/pokemon-list.interface";
import { patchState, signalStore, withComputed, withHooks, withMethods, withState } from "@ngrx/signals";
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { PokemonService } from "../services/pokemon.service";
import { computed, inject } from "@angular/core";
import { debounceTime, pipe, switchMap, tap } from "rxjs";
import { tapResponse } from '@ngrx/operators';
import { PokemonData } from "../interfaces/pokemon-data.interface";
import { PokemonCache } from "../interfaces/pokemon.cache";
import { HttpErrorResponse } from "@angular/common/http";

type PokemonListState = {
    pokemonList: PokemonList;
    limit: number;
    offset: number;
    loadingListState: 'Loading' | 'Loaded' | 'Error';
    pokemonCache: PokemonCache[]

    pokemonSelected: PokemonData | undefined
    loadingPokemonState: 'Loading' | 'Loaded' | 'Error';
    pokemonErrorMessage: string;
}

const initialState: PokemonListState = {
    pokemonList: {
        count: 0,
        results: []
    },
    limit: 5, //--> cantidad de pokemones
    offset: 0, //--> desde que pokemon busco
    loadingListState: 'Loading',
    loadingPokemonState: "Loaded",
    pokemonSelected: undefined,
    pokemonCache: [],
    pokemonErrorMessage: ''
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
        pokemonFirstGame: computed(() => state.pokemonSelected()?.game_indices[0]?.version.name ?? "Primer juego no encontrado"),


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
                                const cache = {
                                    offset: store.offset(),
                                    limit: store.limit(),
                                    pokemonList: pokemonList
                                } as PokemonCache;
                                ///... dentro de un array → “mete los elementos” del array original.
                                // ... dentro de un objeto → “mete las propiedades” del objeto original.
                                patchState(store, {pokemonList, loadingListState: 'Loaded', pokemonCache: [...store.pokemonCache(), cache,]})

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
            this.verifyCache();

        },
        changeLimit(limit: number) {
            patchState(store, { limit, offset: 0 });
            this.verifyCache();
        },
        verifyCache(){
            const cache = store.pokemonCache().find(c => c.limit === store.limit() && c.offset === store.offset())
            if (cache){
                patchState(store, { pokemonList: cache.pokemonList });
            } else {
                this.loadWithPagination(null)
            }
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
                            error: (err: HttpErrorResponse) => {
                                if (err.status == 404){
                                  patchState(store, { loadingPokemonState: 'Error', pokemonErrorMessage: 'El pokemon no existe' })
                                } else {
                                  patchState(store, { loadingPokemonState: 'Error', pokemonErrorMessage: 'Hubo un error al cargar los datos del pokemon' })
                                }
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


