import { State } from "./state.js";
import { PokeAPI } from "./pokeapi.js";
import { type Pokemon } from "./pokeapi.js"

export async function commandCatch(state: State, ...args: string[]): Promise<void> {
    const pokemonName = args[0];
    console.log(`Throwing a Pokeball at ${pokemonName}...`)
    const response = await state.pokeAPI.catchPokemon(pokemonName);

    function checkCatch(baseXP: number): boolean {
        const xpFraction = baseXP / PokeAPI.maximumPokemonXP;
        const catchChance = 1.01 - Math.min(xpFraction, 1);
        const catchRoll = Math.random();
        //console.log(`Pokemon: ${pokemonName}  Base XP: ${response.xp}  Max XP: ${PokeAPI.maximumPokemonXP}  Catch chance: ${catchChance}  Roll to catch ${catchRoll}`)
        return (catchRoll < catchChance ? true : false);
    }
    
    const wasCaught = checkCatch(response.xp);
    if (wasCaught) {
        console.log(`${pokemonName} was caught!`);
        if (!(pokemonName in state.pokedex)) {
            console.log(`Adding ${pokemonName} to Pokedex.`)
            state.pokedex[pokemonName] = response;
        }
    } else {
        console.log(`${pokemonName} escaped!`);
    }
};