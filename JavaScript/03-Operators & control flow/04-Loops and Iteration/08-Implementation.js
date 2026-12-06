/*
-------------------------------------------------
# Loops and Iteration Implementation Assessment |
-------------------------------------------------

## Mini-project: Fitness Progress Analyzer

We will build a program that collects and analyzes daily step records.

** Part A — Input collection
Ask the user how many days of step records they want to enter.

Then collect the step count for each day.
For example:
How many days do you want to record? 5

Enter steps for day 1: 5000
Enter steps for day 2: 8000
Enter steps for day 3: 12000
Enter steps for day 4: 9500
Enter steps for day 5: 11000

For now, we can assume the user enters valid input. We'll study robust validation of repeated input later.

** Part B — Analysis
Calculate:
1. Total steps.
2. Average steps per day.
3. Number of days the user reached 10,000 steps.
4. Number of days below 5,000 steps.
5. Highest daily step count.
6. Lowest daily step count.

** Part C — Output
Display something like:
====== FITNESS PROGRESS REPORT ======

Total days: 5
Total steps: ...
Average steps: ...
Days goal achieved: ...
Low activity days: ...
Highest steps: ...
Lowest steps: ...

=====================================


** Technical requirements
- Use a loop to collect records.
- Use another loop to analyze records, if you choose to store them.
- Use an accumulator for total steps.
- Use conditional statements for classification.
- Use break or continue in a separate small experiment.
- Use meaningful variable names.
- Don't use array methods such as .reduce(), .map(), or .filter() yet. We want to understand loops directly.
- Don't use functions yet. We'll study functions in a future lesson.

** Design before implementation
Think about these questions first:
1. How many iterations should the input loop perform?
2. What variable will track the current day?
3. Where will you store the step counts?
4. How will you calculate the total?
5. How will you determine the highest and lowest values?
6. Why might you need two separate loops?

Don't ask AI to implement this. Write it yourself and bring your code for review.

*/

// 1. How many iterations should the input loop perform?
// - No of days user want to add record of if 5 days then loop should run 5 times.

// 2. What variable will track the current day?
// - My loop counter variable track the current day.

// 3. Where will we store the step counts?
// - In an array, i can do this without any array but in that case i won't be able to store them and it makes even harder for understanding.

// 4. How will we calculate the total?
// - Using an += accumulator for calculating total steps.

// 5. How will we determine the highest and lowest values?
// - We will run a loop which check every day steps and compare it with next day step after this we will asign it to two variables highestSteps and lowestSteps and then compare with each steps and so on and in the end we will get the highest and lowest steps.

// 6. Why might you need two separate loops?
// - One loop to collect data and a another one for analysing data.

import * as readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

// Part A - Input collection
const rl = readline.createInterface({ input, output });

const rawDaysNum = await rl.question("How many days do you want to record? : ");
const daysNum = Number(rawDaysNum);

// Now we have the number of days which user wanted to record.
// Now we have to start a loop for collecting data of each day, but we have to initialize a array first so it will available throught the program and we can use that array for our analysis.
// We will use .push() for storing values into array and use const to declare array because array can be mutate only we cannot redeclare an array.

// This array stores each day steps count on each index.
const steps = [];

for (let day = 1; day <= daysNum; day++) {
  const rawSteps = await rl.question(`Enter steps for day ${day}: `);
  steps.push(Number(rawSteps));
}
rl.close();

// Part B - Analysis

// First we will initialized variables because we have to use our outputs and store it so we can display that analysis in output.

let totalSteps = 0;
const stepGoal = 10000;
let goalCompletedDays = 0;
let lowActivityDays = 0;
let highestSteps = steps[0];
let lowestSteps = steps[0];

for (let i = 0; i < steps.length; i++) {
  const currentStep = steps[i];

  // 1. Total steps.
  totalSteps += currentStep;

  // 3. Number of days the user reached 10000 steps.
  if (currentStep >= stepGoal) {
    goalCompletedDays++;
  }

  // 4. Number of days the user below 5000 steps.
  if (currentStep < 5000) {
    lowActivityDays++;
  }

  // 5. Highest daily step count.
  if (currentStep > highestSteps) {
    highestSteps = currentStep;
  }

  // 6. Lowest daily step count.
  if (currentStep < lowestSteps) {
    lowestSteps = currentStep;
  }
}

// 2. Average steps per day.
const averageSteps = totalSteps / daysNum;

console.log(
  `
        ====== FITNESS PROGRESS REPORT ======

        Total days: ${daysNum}
        Total steps: ${totalSteps}
        Average steps: ${averageSteps}
        Days goal achieved: ${goalCompletedDays}
        Low activity days: ${lowActivityDays}
        Highest steps: ${highestSteps}
        Lowest steps: ${lowestSteps}

        =====================================

        `,
);
