import { State } from "./state.js";

export async function commandInspect(state: State, ...args: string[]): Promise<void> {
    const pokemonName = args[0];
    if (state.pokedex && pokemonName in state.pokedex) {
        const pokemonInfo = state.pokedex[pokemonName];
        console.log(`Name: ${pokemonInfo.name}`);
        console.log(`Height: ${pokemonInfo.height}`);
        console.log(`Weight: ${pokemonInfo.weight}`);
        console.log(`Stats:`);
        for (const stat of pokemonInfo.stats) {
            console.log(`  -${stat.name}: ${stat.value}`);
        }
        console.log(`Types:`);
        for (const type of pokemonInfo.types) {
            console.log(`  - ${type}`);
        }
    } else {
        console.log(`You have not yet caught a ${pokemonName}.`);
    }
    return;
};