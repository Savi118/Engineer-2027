/*
-------------------------------------
# Arrays of Objects and Nested Data |
-------------------------------------

## Why arrays and objects are often combined?
An object represents one entity with multiple properties.

An array represents an ordered collection.

In an application, we often need a collection of entities.

> [!EXAMPLE]
> A fitness tracker might store records for several days:
----------------------------------------------
| const fitnessRecords = [                   |
|   { day: 1, steps: 8500, calories: 2200},  |
|   { day: 2, steps: 12000, calories: 2400}, |
|   { day: 3, steps: 4500, calories: 1900},  |
| ]                                          |
----------------------------------------------
> Here:
> - The outer array stores multiple records.
> - Each object represents one day's data.
> - Each object's properties describe that day's measurements.

This structure is commonly called an array of objects.

## Accessing nested data
-----------------------------------------
| const fitnessRecords = [              |
|   { day: 1, steps: 8500 },            |
|   { day: 2, steps: 12000 },           |
|   { day: 3, steps: 4500 },            |
| ];                                    |
|                                       |
| console.log(fitnessRecords[0]);       |
| console.log(fitnessRecords[0].steps); |
| console.log(fitnessRecords[1].steps); |
-----------------------------------------

The access pattern is:
------------------------------------
|         fitnessRecords           |
|               ↓                  |
|       -----------------          |
|       |    Index 0    |          |
|       | Object: day 1 |          |
|       -----------------          |
|               ↓                  |
|      -------------------         |
|      | Property: steps |         |
|      |       8500      |         |
|      -------------------         |
| First select the array element,  |
| then access its object property. |
------------------------------------
---------------------------
| fitnessRecords[0].steps |
---------------------------
Read it as:
1. Access the first element of fitnessRecords.
2. That element is an object.
3. Read its steps property.

## Processing an array of objects
Suppose we want the total steps across all days.
-----------------------------------------------------
| let totalSteps = 0;                               |
|                                                   |
| for (let i = 0; i < fitnessRecords.length; i++) { |
|   totalSteps += fitnessRecords[i].steps;          |
| }                                                 |
-----------------------------------------------------
Or we want to count goal-achieved days:
-----------------------------------------------------
| let goalDays = 0;                                     |
|                                                   |
| for (let i = 0; i < fitnessRecords.length; i++) { |
|   if (fitnessRecords[i].steps >= 10000) {         |
|     goalDays++;                                   |
|   }                                               |
| }                                                 |
-----------------------------------------------------
Notice that the loop structure is familiar.
The new part is that instead of reading a primitive array element directly, we access a property on an object.

## Nested data in applications
Real application data can have more layers:
-----------------------------------------------
| const user = {                              |
|   name: "Alex",                             |
|   fitness: {                                |
|     dailyGoal: 10000,                       |
|     records: [                              |
|       { date: "2026-12-01", steps: 8500 },  |
|       { date: "2026-12-02", steps: 12000 }, |
|     ],                                      |
|   },                                        |
| };                                          |
-----------------------------------------------

We can access the second day's steps like this:
---------------------------------
| user.fitness.records[i].steps |
---------------------------------

> [!IMPORTANT]
> Don't memorize the chain.
> Understand each step.

*/

// Exercise - Data processing
// Given:

const records = [
  { day: 1, steps: 8500 },
  { day: 2, steps: 12000 },
  { day: 3, steps: 4500 },
  { day: 4, steps: 10000 },
];

/*
Answer these without executing:
1. What is records[2].steps?
- 4500

2. What is records[0].day?
- 1

3. How many records meet or exceed 10,000 steps?
- 2

*/

// 4. Write a for loop that calculates total steps.
let totalSteps = 0;

for (let i = 0; i < records.length; i++) {
  totalSteps += records[i].steps;
}

console.log(totalSteps);

// 5. Write a for loop that counts days with fewer than 5000 steps.

let lowStepsDays = 0;

for (let i = 0; i < records.length; i++) {
  if (records[i].steps < 5000) {
    lowStepsDays++;
  }
}

console.log(lowStepsDays);

