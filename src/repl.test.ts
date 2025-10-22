import { cleanInput } from "./repl";
import { describe, expect, test } from "vitest";

describe.each([
    {
        input: " hello world ",
        expected: ["hello", "world"],
    },
    {
        input: " PIKACHU  ELECTRIC   TYPE ",
        expected: ["pikachu", "electric", "type"],
    },
    {
        input: "  MAGIKARP  \t usELESS type  ",
        expected: ["magikarp", "useless", "type"],
    },
    {
        input: "\t\tBulbasaur\tGrass\tPoison\t",
        expected: ["bulbasaur", "grass", "poison"],
    }
])("cleanInput($input)", ({ input, expected}) => {
    test(`Expected: ${expected}`, () => {
        const actual = cleanInput(input);
        expect(actual).toHaveLength(expected.length);
        for (const token in expected) {
            expect(actual[token]).toBe(expected[token]);
        }
    })
})