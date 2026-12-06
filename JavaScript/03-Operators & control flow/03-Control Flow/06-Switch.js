/*
---------------------
# Switch Conditions |
---------------------

So far, we've learned to use if....else if when choosing between alternatives.
But imagine a program where the user selects one of several fixed options.
-------------------
| 1-Chest workout |
| 2-Back workout  |
| 3-Leg workout   |
| 4-Rest day      |
-------------------
A switch statement can be useful here.

## Basic syntax
--------------------------------------
| const choice = 2;                  |
|                                    |
| switch (choice) {                  |
|   case 1:                          |
|     console.log("Chest workout");  |
|     break;                         |
|   case 2:                          |
|     console.log("Back workout");   |
|     break;                         |
|   case 3:                          |
|     console.log("Leg workout");    |
|     break;                         |
|   case 4:                          |
|     console.log("Rest day");       |
|     break;                         |
|   default:                         |
|     console.log("Invalid choice"); |
| }                                  |
--------------------------------------
Since choice is 2, the second case executes.

## Understanding the keywords
-----------------------------------------------
| keyword | Purpose                           |
|---------|-----------------------------------|
| switch  | Starts the selection structure    |
| case    | Defines a possible matching value |
| break   | Exits a switch statement          |
| default | Runs when no case matches         |
-----------------------------------------------

## Why is break important?
Consider:
-----------------------------
| const choice = 2;         |
|                           |
| switch (choice) {         |
|   case 1:                 |
|     console.log("Chest"); |
|   case 2:                 |
|     console.log("Back");  |
|   case 3:                 |
|     console.log("Leg");   |
| }                         |
-----------------------------
Output:
--------
| Back |
| Leg  |
--------
Why?
Once a case matches, JavaScript executes statements from that case onward until it reaches a break, another control-flow statement that exits the switch, or the end of the switch.
This behavior is called fall-through.

Add break:
-----------------------------
| const choice = 2;         |
|                           |
| switch (choice) {         |
|   case 1:                 |
|     console.log("Chest"); |
|     break;                |
|   case 2:                 |
|     console.log("Back");  |
|     break;                |
|   case 3:                 |
|     console.log("Leg");   |
|     break;                |
| }                         |
-----------------------------
Now only "Back" prints.

## The default case
If none of the cases match, the default branch runs.
-------------------------------------------------
| const choice = 10;                            |
|                                               |
| switch (choice) {                             |
|   case 1:                                     |
|     console.log("Chest");                     |
|     break;                                    |
|   case 2:                                     |
|     console.log("Chest");                     |
|     break;                                    |
|   default:                                    |
|     console.log("Invalid workout selection"); |
| }                                             |
-------------------------------------------------
Output:
-----------------------------
| Invalid workout selection |
-----------------------------

> [!NOTE]
> default is conventionally written at the end, as we've done.
> However, JavaScript allows it in other positions too.
> Execution can fall through from a preceding case into default if there is no break.
> We don't need to use that behavior in ordinary code.

## Grouping multiple cases
We can intentionally allow multiple cases to share the same execution block.
-------------------------------
| const day = "Saturday";     |
|                             |
| switch (day) {              |
|   case "Saturday":          |
|   case "Sunday":            |
|     console.log("Weekend"); |
|     break;                  |
|   default:                  |
|     console.log("Weekday"); |
| }                           |
-------------------------------
Both Saturday and Sunday lead to the same result.

## switch uses strict comparison
A common mistake:
--------------------------------------
| const choice = "2";                |
|                                    |
| switch (choice) {                  |
|   case 2:                          |
|     console.log("Back workout");   |
|     break;                         |
|   default:                         |
|     console.log("Invalid choice"); |
| }                                  |
--------------------------------------
This prints:
------------------
| Invalid choice |
------------------
Because "2" and 2 have different types.


> [!IMPORTANT]
> A switch case comparison uses strict equality semantics.
> This is particularly important when reading user input from Node.js, because rl.question() returns strings.
> We can convert it first:
-------------------------------------
| const choice = Number(rawChoice); |
-------------------------------------

## switch vs if....else if
--------------------------------------------------------
| Situation                   | Better starting choice |
|-----------------------------|------------------------|
| Exact menu option matching  | switch                 |
| Exact status matching       | switch can be suitable |
| Numeric ranges              | if...else if           |
| Multiple complex conditions | if...else if           |
| Conditions using && and ||  | Usually if...else if   |
--------------------------------------------------------

*/

// Build a small Workout Selection Menu using Node.js.

// Requirements:
// 1. Ask the user to select a workout:
//    - 1 — Chest
//    - 2 — Back
//    - 3 — Legs
//    - 4 — Rest day
// 2. Convert the input to a number.
// 3. Use switch.
// 4. Handle invalid selections with default.
// 5. Use break correctly.
// 6. Close the readline interface.

import * as readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

const rl = readline.createInterface({ input, output });

console.log(`
        To select a workout:
        1 - Chest
        2 - Back
        3 - Legs
        4 - Rest day
        `);
const rawChoice = await rl.question("Enter a choice to select workout: ");
rl.close();
const choice = Number(rawChoice);

switch (choice) {
  case 1:
    console.log("Chest workout");
    break;
  case 2:
    console.log("Back workout");
    break;
  case 3:
    console.log("Leg workout");
    break;
  case 4:
    console.log("Rest day");
    break;
  default:
    console.log("Invalid workout selection.");
}
