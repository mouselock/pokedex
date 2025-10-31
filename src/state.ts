//callback: (state: State) => void;
import { createInterface, type Interface} from "readline";
import { commandExit } from "./commandExit.js";
import { commandHelp } from "./commandHelp.js";
import { commandMap } from "./commandMap.js";
import { commandMapB } from "./commandMapB.js";
import { commandExplore } from "./commandExplore.js";
import { commandCatch } from "./commandCatch.js";
import { commandInspect } from "./commandInspect.js";
import { commandPokedex } from "./commandPokedex.js";

import { PokeAPI } from "./pokeapi.js";
import { type Pokemon } from "./pokeapi.js";

export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State, ...args: string[]) => Promise<void>;
};

export type State = {
    commands: Record<string, CLICommand>;
    rL: Interface;
    pokeAPI: PokeAPI;
    nextLocationURL?: string;
    prevLocationsURL?: string;
    pokedex: Record<string, Pokemon>;
}

export function initState(): State {
    return {
        commands:   {
            exit: {
              name: "exit",
              description: "Exits the pokedex",
              callback: commandExit,
            },
            help: {
                name: "help",
                description: "Displays a help message",
                callback: commandHelp,
            },
            map: {
                name: "map",
                description: "Lists the next 20 areas available on the pokedex",
                callback: commandMap,
            },
            mapb: {
                name: "mapb",
                description: "Lists the previous 20 areas available on the pokedex",
                callback: commandMapB,
            },
            explore: {
                name: "explore",
                description: "Lists all Pokémon in a given location area",
                callback: commandExplore,
            },
            catch: {
                name: "catch",
                description: "Attempts to throw a pokeball at a named pokemon and catch it",
                callback: commandCatch,
            },
            inspect: {
                name: "inspect",
                description: "Inspect the Pokedex for an already caught pokemon",
                callback: commandInspect,
            },
            pokedex: {
                name: "pokedex",
                description: "Outputs the Pokemon available in your pokedex",
                callback: commandPokedex, 
            }
            // can add more commands here
          },
        rL: createInterface({
            input: process.stdin,
            output: process.stdout,
            prompt: "POKEDEX: "
        }),
        pokeAPI: new PokeAPI(),
        nextLocationURL: undefined,
        prevLocationsURL: undefined,
        pokedex: {},
    }
}