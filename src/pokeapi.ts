import { Cache } from "./pokecache.js";

export class PokeAPI {
    private static readonly baseURL = "https://pokeapi.co/api/v2/location-area/";

    #locationAreaCache = new Cache(1000 * 60 * 5); // 5 minutes
    constructor() {}

    async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
        const activeURL = pageURL ?? PokeAPI.baseURL;
        if (!activeURL) {
            throw new Error("An invalid location URL was provided.");
        }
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
            //console.log(data);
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
        throw new Error("Not implemented yet.");
    }
}

export type ShallowLocations = {
    next: string;
    previous: string;
    names: Array<string>;
};

export type Location = {

};

