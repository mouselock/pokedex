import { Cache } from "./pokecache.js";

export class PokeAPI {
    private static readonly baseURL = "https://pokeapi.co/api/v2/location-area/";
    private static readonly pokemonURL = "https://pokeapi.co/api/v2/pokemon/";
    public static readonly maximumPokemonXP = 608;

    #locationAreaCache = new Cache(1000 * 60 * 5); // 5 minutes
    #locationPokemonCache = new Cache(1000 * 60 * 5); // 5 minutes
    #pokemonCache = new Cache(1000 * 60 * 5); // 10 minutes
    constructor() {}


    async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
        const activeURL = pageURL ?? PokeAPI.baseURL;
        if (!activeURL) { throw new Error("An invalid location URL was provided."); }

        const alreadyCached = this.#locationAreaCache.get<Promise<ShallowLocations>>(activeURL);
        if (alreadyCached) {
            return alreadyCached;
        }
        try {
            const response = await fetch(activeURL);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            type fetchResponse = {next: string | null,
                                  previous: string | null,
                                  results: Array<{name: string}>};
            const data = await response.json() as fetchResponse;
            const locationAreaPromise = {
                next: data.next, 
                previous: data.previous,                          
                names: data.results.map(result => result.name),
            } as ShallowLocations;
            this.#locationAreaCache.add(activeURL, locationAreaPromise);
            return locationAreaPromise
        } catch (error) {
            console.log(`Error fetching locations from URL: ${activeURL}`);
            console.log(`  Error was: ${error}`);
            throw new Error("Failed to fetch valid locations.");
        }
    }

    async fetchLocation(locationName: string): Promise<Location> {
        const activeURL = `${PokeAPI.baseURL}${locationName}/`;
        if (!locationName) { throw new Error("No valid location name was provided."); }

        const alreadyCached = this.#locationPokemonCache.get<Promise<Location>>(locationName);
        if (alreadyCached) { return alreadyCached;}
        try {
            const response = await fetch(activeURL);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            type fetchResponse = {name: string,
                                  pokemon_encounters: Array<{pokemon: {name: string, url: string}}>};
            const data = await response.json() as fetchResponse;
            const locationPokemon = {
                name: data.name,
                pokemon: data.pokemon_encounters.map(entry => entry.pokemon.name), 
            } as Location;
            this.#locationPokemonCache.add(locationName, locationPokemon);
            return locationPokemon;
        } catch (error) {
            console.log(`Error fetching list of pokemon from location ${locationName}`);
            console.log(`  Error was: ${error}`);
            throw new Error(`Failed to fetch list of pokemon from ${locationName}.`);
        } 
    }

    async catchPokemon(pokemonName: string): Promise<Pokemon> {
        const activeURL = `${PokeAPI.pokemonURL}${pokemonName}/`;
        if (!pokemonName) { throw new Error("No valid pokemon name was provided."); }
        const alreadyCached = this.#pokemonCache.get<Promise<Pokemon>>(pokemonName);
        if (alreadyCached) {  return alreadyCached; }
        try {
            const response = await fetch(activeURL);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            type fetchResponse = {
                name: string;
                base_experience: number;
                height: number;
                weight: number;
                stats: Array<{base_stat: number, stat : {name: string}}>;
                types: Array<{type: {name: string, url: string}}>;
            };
            const data = await response.json() as fetchResponse;
            const expFraction = data.base_experience / PokeAPI.maximumPokemonXP;
            const wasCaught = Math.random() < (1.01 - Math.max(expFraction, 1)) ? true : false;
            const caughtPokemon = {
                name: data.name,
                xp: data.base_experience,
                caughtBefore: wasCaught,
                height: data.height,
                weight: data.weight,
                stats: data.stats.map(stat => ({name: stat.stat.name, value: stat.base_stat})),
                types: data.types.map(pokemon => (pokemon.type.name)) as Array<string>,
            } as Pokemon;
            this.#pokemonCache.add(pokemonName, caughtPokemon);
            return caughtPokemon;
        } catch (error) {
            console.log(`Error trying to catch the pokemon ${pokemonName}`);
            console.log(`  Error was: ${error}`);
            throw new Error(`Failed during catch attempt of pokemon named ${pokemonName}`);
        }
    }
}

export type ShallowLocations = {
    next: string;
    previous: string;
    names: Array<string>;
};

export type Location = {
    name: string;
    pokemon: Array<string>;
};


export type Pokemon = {
    name: string;
    xp: number;
    height: number;
    weight: number;
    stats: Array<{name: string, value: number}>;
    types: Array<string>;

}

