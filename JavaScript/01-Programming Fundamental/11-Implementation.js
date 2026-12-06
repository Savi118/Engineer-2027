/*
------------------------------------------------------
# Programming Fundamentals Implementation Assessment |
------------------------------------------------------

Project : Basic Fitness Information Calculator.

The program should :

1. Store a person's weight.
2. Store their daily step count.
3. Store calories consumed.
4. Calculate a simple numerical result using the information
5. Display the information using console.log().

Requirements:

- Use JavaScript
- Write your own code.
- Run it using Node.js.
- Don't use a database.
- Don't use React.
- Don't use any AI-generated implementation.

*/

import * as readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

const rl = readline.createInterface({ input, output });

let rawWeight = await rl.question("Enter your weight: ");
let rawSteps = await rl.question("Enter your today's total steps: ");
let rawFoodWeight = await rl.question("Enter weight of your food: ");
rl.close()


let weight = Number(rawWeight);
let steps = Number(rawSteps);
let foodWeight = Number(rawFoodWeight);

// We are assuming an X food which carries 50 calories per 100g
let calories = (foodWeight / 100) * 50;

console.log("Your Weight: ", weight);
console.log("Your Total Steps: ", steps);
console.log("Your Total Calories: ", calories);

