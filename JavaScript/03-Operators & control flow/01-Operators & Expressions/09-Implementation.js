/*
-----------------------------------------------------
# Operators & Expressions Implementation Assessment |
-----------------------------------------------------

Mini exercise: Fitness Statistics Calculator

Build a small JavaScript program using only concepts we've learned.

** Requirements

* Create variables for:
- User's name
- Daily steps
- Step goal
- Weight
- Calories consumed
- Premium membership status

* Then calculate:
1. How many steps remain until the user's goal.
2. Percentage of the step goal completed.
3. Whether the user has reached the step goal.
4. Whether the user is a premium member who has also reached the goal.
5. Calories remaining from a daily calorie target.
6. Whether the user has exceeded the calorie target.
7. Whether the user's step count is divisible by 1,000.

** Example scenario
We can use these test values:
------------------------------
| Variable          | Value  |
|-------------------|--------|
| Name              | "Savi" |
| Steps             | 8,450  |
| Step goal         | 10,000 |
| Weight            | 90.5   |
| Calories consumed | 1,850  |
| Calorie target    | 2,200  |
| Premium           | true   |
------------------------------


Program output
Our output should communicate results clearly, for example:
---------------------------------
|  ===== FITNESS SUMMARY =====  |
|-------------------------------|
| Name: Savi                    |
| Steps: 8450                   |
| Goal: 10000                   |
| Steps remaining: ...          |
| Goal completed: ...           |
| Goal completion: ...%         |
| Premium goal achievement: ... | 
| Calories remaining: ...       |
| Exceeded calorie target: ...  |
| Steps divisible by 1000: ...  |
---------------------------------

This is an implementation exercise, not a copy-paste exercise.

Constraints
- Use const and let appropriately.
- Use arithmetic, comparison, logical and assignment operators.
- Use template literals for output.
- Don't use if, loops, functions, arrays, or objects yet unless you want to experiment independently. The required version should work without them.
- Keep the code readable.

Bonus challenge

What happens when the user has already exceeded the step goal?

For example, steps = 12000 and stepGoal = 10000.
Our program should not report that the user needs negative steps. Think about how you would represent the remaining steps correctly. Don't use any new operators before you understand them.

*/

import * as readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

const rl = readline.createInterface({ input, output });

let name = await rl.question("Enter your name: ");
let rawSteps = await rl.question("Enter your today total steps: ");
let rawWeight = await rl.question("Enter your today weight: ");
let rawFoodWeightX = await rl.question("Enter your today 1st meal weight: ");
let rawFoodWeightY = await rl.question("Enter your today 2nd meal weight: ");
let rawFoodWeightZ = await rl.question("Enter your today 3rd meal weight: ");
rl.close();

const steps = +rawSteps;
const weight = +rawWeight;
const foodWeightX = +rawFoodWeightX;
const foodWeightY = +rawFoodWeightY;
const foodWeightZ = +rawFoodWeightZ;

const stepGoal = 10000;
const caloriesTarget = 2200;
const isPremium = true;

// One thing we going to take meal as
// 1st - X which has 200 calories per 100 g
// 2nd - Y which has 60 calories per 100 g
// 3rd - Z which has 150 calories per 100 g

const caloriesOfX = (foodWeightX / 100) * 200;
const caloriesOfY = (foodWeightY / 100) * 60;
const caloriesOfZ = (foodWeightZ / 100) * 150;

const totalCalories = caloriesOfX + caloriesOfY + caloriesOfZ;

console.log(
  `
        === FITNESS SUMMARY ===
        Name : ${name}
        Weight : ${weight}
        Steps : ${steps}
        Goal : ${stepGoal}
        Steps remaining : ${(steps < stepGoal && stepGoal - steps) || 0}
        Goal completed : ${steps >= stepGoal}
        Goal completion : ${(steps / stepGoal) * 100}%
        Premium goal achievement: ${isPremium && steps >= stepGoal}
        Calories remaining: ${(totalCalories < caloriesTarget && caloriesTarget - totalCalories) || 0}
        Exceeded calorie target: ${totalCalories > caloriesTarget}
        Steps divisible by 1000: ${steps % 1000 === 0}
        `,
);
