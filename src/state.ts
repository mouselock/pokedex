//callback: (state: State) => void;
import { createInterface, type Interface} from "readline";
import { commandExit } from "./commandExit.js";
import { commandHelp } from "./commandHelp.js";

export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State) => void;
};

export type State = {
    commands: Record<string, CLICommand>;
    rL: Interface;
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
            }
            // can add more commands here
          },
        rL: createInterface({
            input: process.stdin,
            output: process.stdout,
            prompt: "POKEDEX: "
        }),
    }
}