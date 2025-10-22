import { State } from "./state";

export function commandExit(state: State): void {
    console.log("Closing the Pokedex... Goodbye!");
    state.rL.close();
    process.exit(0);
};