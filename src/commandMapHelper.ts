import { State } from "./state.js";

export async function mapHelper(state: State, direction: "next" | "previous"): Promise<void> {
    const targetURL = direction === "next" ? state.nextLocationURL : state.prevLocationsURL;
    const response = await state.pokeAPI.fetchLocations(targetURL);
    state.nextLocationURL = response.next;
    state.prevLocationsURL = response.previous;
    if (response.names.length !== 0) {
        for (const location of response.names) {
            console.log(location);
        }
    }
}
