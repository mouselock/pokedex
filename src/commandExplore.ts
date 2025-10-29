import { State } from "./state.js";

export async function commandExplore(state: State, ...args: string[]): Promise<void> {
    const location = args[0];
    const response = await state.pokeAPI.fetchLocation(location);
    if (response.pokemon.length !== 0) {
        console.log("Found Pokemon:");
        for (const pokemon of response.pokemon) {
            console.log(` - ${pokemon}`);
        }
    }
};