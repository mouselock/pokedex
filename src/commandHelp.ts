import { CLICommand } from "./command.js";

export function commandHelp(getCommands: Record<string, CLICommand>): void {
    console.log("Welcome to the Pokedex!");
    console.log("Usage:");
    console.log("\n");

    for (const value of Object.values(getCommands)) {
        console.log(`${value.name}: ${value.description}`);
    }
};