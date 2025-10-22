import { CLICommand } from "./command.js";

export function commandExit(getCommands: Record<string, CLICommand>): void {
    console.log("Closing the Pokedex... Goodbye!");
    process.exit(0);
};