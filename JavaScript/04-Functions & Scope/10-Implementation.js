/*
-----------------------------------------------
# Functions & Scope Implementation Assessment |
-----------------------------------------------

## Mini-project: Fitness Progress Analyzer v2
We built the first version using loops and arrays.

Today, rebuild the analyzer using functions.

Do not copy your previous implementation and simply wrap the whole program inside one function. 
The goal is to practice decomposition.

** Requirements
* Part A — Input collection
The program should:
- Ask for the number of days.
- Collect daily step counts.
- Store the values in an array.
- Validate that the number of days is a positive safe integer.
- Validate that daily steps are nonnegative safe integers.
- Keep asking for input if the user enters invalid values.

* Part B — Analysis
Calculate:
- Total steps.
- Average steps per day.
- Goal-achieved days (10,000 or more).
- Low-activity days (below 5,000).
- Highest daily steps.
- Lowest daily steps.

* Part C — Report
Display a readable fitness report.

* Part D — Function design
Your program must contain at least these logical responsibilities:
------------------------------------------------------
| Responsibility          | Expected behavior        |
|-------------------------|--------------------------|
| Collect records         | Gather daily step counts |
| Calculate total         | Return total steps       |
| Calculate average       | Return average           |
| Count goal days         | Return count             |
| Count low-activity days | Return count             |
| Find highest            | Return maximum           |
| Find lowest             | Return minimum           |
| Generate report         | Display the final report |
------------------------------------------------------

We can choose your own function names and whether to add other useful functions.

** Design before coding
Before writing code, answer these questions in your notes:
1. Which functions need parameters?
2. Which functions should return a value?
3. Which functions should use console.log()?
4. Which function needs to access the steps array?
5. Should every calculation function ask for user input?
6. How will your main program coordinate all the functions?
7. If a function receives an array, should it modify that array or only read it?
8. Which responsibilities belong together, and which should remain separate?
Then implement independently.


*/

import * as readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

const rl = readline.createInterface({ input, output });

console.log("|| === Fitness Progress Analyzer === ||");
let daysCount;
let isDaysCountValid;
do {
  const rawDaysCount = await rl.question(
    "How many days you want to analyze? : ",
  );
  daysCount = Number(rawDaysCount);
  isDaysCountValid = Number.isSafeInteger(daysCount) && daysCount > 0;
  if (!isDaysCountValid) {
    console.log("Please enter a positive whole number of days.");
  }
} while (!isDaysCountValid);

// Design collect steps:
// - Ask for step input for each day.
// - Check if the value is valid or not and if not valid ask again.
// - return the array with stored value.
async function collectSteps(days) {
  let steps = [];
  for (let day = 1; day <= days; day++) {
    let todaySteps;
    let isStepsValid;
    do {
      const rawSteps = await rl.question(`Enter steps for day ${day}: `);
      todaySteps = rawSteps === "" ? NaN : Number(rawSteps);
      isStepsValid = Number.isSafeInteger(todaySteps) && todaySteps >= 0;
      if (!isStepsValid) {
        console.log("Please enter a non-negative whole number of steps.");
      }
    } while (!isStepsValid);
    steps.push(todaySteps);
  }
  return steps;
}

// Design calculate total:
// - calculate each steps from the array.
function calculateTotal(steps) {
  let total = 0;
  for (let i = 0; i < steps.length; i++) {
    total += steps[i];
  }
  return total;
}

function calculateAverage(total, days) {
  return total / days;
}

function checkAchievedDays(steps) {
  let achievedDays = 0;
  for (let i = 0; i < steps.length; i++) {
    if (steps[i] >= 10000) {
      achievedDays++;
    }
  }
  return achievedDays;
}

function checkLowActiveDays(steps) {
  let lowActivityDays = 0;
  for (let i = 0; i < steps.length; i++) {
    if (steps[i] < 5000) {
      lowActivityDays++;
    }
  }
  return lowActivityDays;
}

function findHighestSteps(steps) {
  if (!Array.isArray(steps) || steps.length === 0) {
    return null;
  }
  let maximumSteps = steps[0];
  for (let i = 0; i < steps.length; i++) {
    if (steps[i] > maximumSteps) {
      maximumSteps = steps[i];
    }
  }
  return maximumSteps;
}

function findLowestSteps(steps) {
  if (!Array.isArray(steps) || steps.length === 0) {
    return null;
  }
  let minimumSteps = steps[0];
  for (let i = 0; i < steps.length; i++) {
    if (steps[i] < minimumSteps) {
      minimumSteps = steps[i];
    }
  }
  return minimumSteps;
}

const steps = await collectSteps(daysCount);
rl.close();
const calculateStatistics = (steps) => {
  const totalSteps = calculateTotal(steps);
  const averageSteps = calculateAverage(totalSteps, steps.length);
  const achievedDays = checkAchievedDays(steps);
  const lowActivityDays = checkLowActiveDays(steps);
  const maximumSteps = findHighestSteps(steps);
  const minimumSteps = findLowestSteps(steps);

  return {
    total: totalSteps,
    average: averageSteps,
    achievedDays,
    lowActivityDays,
    maximumSteps,
    minimumSteps,
  };
};

function generateReport(report) {
  console.log(
    `
        || ===== Your Fitness Progress Analyzer ===== ||
        ||============================================||
        || Total steps : ${report.total}              
        || Average steps : ${report.average}          
        || Goal achieved days : ${report.achievedDays}         
        || Low-activity day : ${report.lowActivityDays}
        || Maximum steps : ${report.maximumSteps}     
        || Minimum steps : ${report.minimumSteps}     
        ||============================================||
        `,
  );
}

generateReport(calculateStatistics(steps));
