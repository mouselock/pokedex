import { createInterface } from "readline";
// import { getCommands } from "./command.js";
import { State } from "./state.js";

export function cleanInput(input: string): string[]{
    const tokens = input.split(/\s+/)
                        .filter(token => token !=='')
                        .map(token => token.toLowerCase());
    return tokens;
}

// const rl = createInterface({
//     input: process.stdin,
//     output: process.stdout,
//     prompt: "POKEDEX: "
// })
export function startREPL(state: State) {
    state.rL.prompt();
    state.rL.on("line", (line: string) => {
        const tokens = cleanInput(line);
        if (tokens.length !== 0) {
            if (tokens[0] in state.commands) {
                try {
                    state.commands[tokens[0]].callback(state);    
                } catch (error) {
                    console.log(`Encountered an error running ${state.commands[tokens[0]].name}:`);
                    console.log(`${error}`)
                }
            } else {
                console.log(`Unknown command`);
            }
        }
        state.rL.prompt();
    });
}