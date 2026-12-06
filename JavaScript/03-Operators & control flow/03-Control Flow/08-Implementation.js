/*
------------------------------------------
# Control Flow Implementation Assessment |
------------------------------------------

## Project: Fitness Activity Classifier

### Create a Node.js program that asks the user for:
- Name
- Daily steps
- Weight
- Membership status (yes or no)

Requirements
A. Input conversion
- Convert steps and weight into numbers.
- Convert membership input into a consistent format suitable for comparison.

B. Step classification
Classify activity:
--------------------------------------
| Steps          | Classification    |
|----------------|-------------------|
| Below 5,000    | Low activity      |
| 5,000–9,999    | Moderate activity |
| 10,000 or more | Goal achieved     |
--------------------------------------


C. Basic validation
- Step count must be a nonnegative safe integer.
- Weight must be a finite number greater than zero.
- Invalid inputs should display appropriate error messages.

D. Membership
- If membership is yes, show premium member.
- If membership is no, show standard member.
- Any other input should be treated as invalid.

E. Output
Display a summary containing the user's name, weight, step count, activity classification, and membership status.

Constraints
- Use if, else if, else.
- Use logical operators where appropriate.
- Use at least one nested conditional or a switch.
- Use a ternary operator for one simple value selection.
- Do not use loops or functions yet.
- Write the implementation independently.

> [!IMPORTANT]
> First design the decision flow on paper.
> Think about which inputs need validation before classification. 
> Don't start by writing the whole program at once.

*/

import * as readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

const rl = readline.createInterface({ input, output });

console.log("|| Fitness Activity Classifier ||");
console.log("Please enter your details here:");

const name = await rl.question("Enter your name: ");
const rawSteps = await rl.question("Enter your today steps: ");
const rawWeight = await rl.question("Enter your weight: ");
const rawIsMember = await rl.question("Are you a member? (yes or no): ");
rl.close();

const steps = Number(rawSteps);
const weight = Number(rawWeight);

// Steps should be a safe integer and greater than or equal to 0.
// Weight should be a finite number and greater than 0.
const isStepValid = Number.isSafeInteger(steps) && steps >= 0;
const isWeightValid = Number.isFinite(weight) && weight > 0;
const isMembershipValid =
  rawIsMember.trim().toLowerCase() === "yes" ||
  rawIsMember.trim().toLowerCase() === "no";

let isMember;
switch (rawIsMember.trim().toLowerCase()) {
  case "yes":
    isMember = "Premium member";
    break;
  case "no":
    isMember = "Standard member";
    break;
  default:
    isMember = "Invalid response";
}

let activeStatus;
if (isStepValid) {
  if (steps >= 10000) {
    activeStatus = "Goal achieved";
  } else if (steps >= 5000) {
    activeStatus = "Moderate activity";
  } else {
    activeStatus = "Low activity";
  }
} else {
  activeStatus = "Invalid status";
}

const isInvalid = !isStepValid || !isWeightValid || !isMembershipValid;

const summary = isInvalid
  ? "Invalid output"
  : `
        ||   Fitness Activity Classifier Summary ||
        -------------------------------------------
        Name : ${name}
        Weight: ${weight}
        Daily steps: ${steps}
        Activity type: ${activeStatus}
        Membership type: ${isMember}
        -------------------------------------------
        || Thanks for using our program.         ||
`;

console.log(summary);
