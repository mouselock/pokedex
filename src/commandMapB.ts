import { mapHelper } from "./commandMapHelper.js";
import { State } from "./state";

export async function commandMapB(state: State): Promise<void> {
    if (!state.prevLocationsURL) {
        console.log("No previous locations to display.");
        return;
    }
    return await mapHelper(state, "previous");
};