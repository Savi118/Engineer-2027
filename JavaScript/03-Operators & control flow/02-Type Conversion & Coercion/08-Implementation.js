/*
----------------------------------------------------------
# Type Conversion and Coercion Implementation Assessment |
----------------------------------------------------------

Create a tiny input-conversion program using Node.js.

Requirements:
1. Ask the user for their weight.
2. Convert the input to a number.
3. Check whether the result is finite.
4. Display the converted value and its type.
5. Do not yet implement complex validation.

*/

import * as readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

const rl = readline.createInterface({ input, output });

const rawWeight = await rl.question("Enter your weight: ");
rl.close();
const weight = Number(rawWeight);

if (Number.isFinite(weight)) {
  console.log("Weight is a finite number.");
} else {
  console.log("Weight is not a finite number.");
}

console.log(`
        Weight : ${weight}
        Value type: ${typeof weight}
        `);
