import { createInterface } from "readline";
import { getCommands } from "./command.js";

export function cleanInput(input: string): string[]{
    const tokens = input.split(/\s+/)
                        .filter(token => token !=='')
                        .map(token => token.toLowerCase());
    return tokens;
}

const rl = createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: "POKEDEX: "
})
export function startREPL() {

    rl.prompt();
    rl.on("line", (line: string) => {
        const tokens = cleanInput(line);
        if (tokens.length !== 0) {
            if (tokens[0] in getCommands()) {
                try {
                    getCommands()[tokens[0]].callback(getCommands());    
                } catch (error) {
                    console.log(`Encountered an error running ${getCommands()[tokens[0]].name}:`);
                    console.log(`${error}`)
                }
            } else {
                console.log(`Unknown command`);
            }
        }
        rl.prompt();
    });
}