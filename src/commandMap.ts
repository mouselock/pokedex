import { mapHelper } from "./commandMapHelper.js";
import { State } from "./state";

export async function commandMap(state: State): Promise<void> {
    if (!state.nextLocationURL && state.prevLocationsURL) {
        console.log("No more locations to display.");
        return;
    }
    return await mapHelper(state, "next");
};