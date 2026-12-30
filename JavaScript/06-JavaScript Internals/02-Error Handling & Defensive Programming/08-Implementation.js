/*
--------------------------------------------------------------------
# Error Handling & Defensive Programming Implementation Assessment |
--------------------------------------------------------------------

## Project: Error-Resilient Fitness Data Processor

Today, we'll design a small application that validates fitness data, processes it, and reports failures predictably.

We'll use your previous Fitness Progress Analyzer experience.

** Requirements
* The application receives records:
-------------------------------
| const records = [           |
|   { day: 1, steps: 8000 },  |
|   { day: 2, steps: 10500 }, |
|   { day: 3, steps: 6500 },  |
|   { day: 4, steps: 12000 }, |
| ];                          |
-------------------------------

* It should calculate:
- Total steps.
- Average steps.
- Number of days the 10,000-step goal was achieved.
- Highest step count.

* Architecture: 
---------------------
| Input Records     |
|      ↓            |
| validateRecords() |
|      ↓            |
| processRecords()  |
|      ↓            |
| generateReport()  |
---------------------

* We'll keep the responsibilities separate.
----------------------------------------------
| Function          | Responsibility         |
|-------------------|------------------------|
| validateRecords() | Validate incoming data |
| processRecords()  | Calculate statistics   |
| generateReport()  | Format the result      |
----------------------------------------------

### Part 1 — Define validation rules

Before writing code, establish these rules:
1. Input must be an array.
2. Array must contain at least one record.
3. Every record must be an object.
4. Every record must have a valid day.
5. day must be a positive safe integer.
6. steps must be a nonnegative safe integer.
7. Steps cannot exceed 50,000.
8. Duplicate days are invalid.

For this exercise, reject the entire dataset if any record is invalid. Don't partially process it.

### Part 2 — Define the result contracts
A successful validation should return something like:
--------------------
| {                |
|   success: true, |
|   data: records, |
|   error: null    |
| }                |
--------------------

A failed validation:
--------------------------------------
| {                                  |
|   success: false,                  |
|   data: null,                      |
|   error: "Invalid steps on day 2." |
| }                                  |
--------------------------------------


A successful processing result should return:
---------------------------
| {                       |
|   success: true,        |
|   data: {               |
|     totalSteps: 37000,  |
|     averageSteps: 9250, |
|     goalDays: 2,        |
|     highestSteps: 12000 |
|   },                    |
|   error: null           |
| }                       |
---------------------------

*/

/*
### Our first task

Start by designing validateRecords().

Before writing it, answer these three questions:
1. Why should validation happen before processing?
- It would be better for other processes because it gets a validated data.

2. Why are we rejecting the entire dataset instead of processing only valid records?
- Because we are showing a single structural data so it would be easy if we reject entire dataset instead of processing only valid records.

3. Which data structure could help us efficiently detect duplicate days, and why?
- Set() help up efficiently detect duplicate days because it make records as a unique one and if any duplicate showed up it gives us the errors.

*/

function validateRecords(arr) {
  // Array validation
  if (!Array.isArray(arr)) {
    return {
      success: false,
      data: null,
      error: "Invalid: must be an array",
    };
  }

  if (arr.length === 0) {
    return {
      success: false,
      data: null,
      error: "Invalid: dataset cannot be empty",
    };
  }
  const seenDays = new Set();
  // Record validation
  for (const record of arr) {
    if (
      typeof record !== "object" ||
      record === null ||
      Array.isArray(record)
    ) {
      return {
        success: false,
        data: null,
        error: "Invalid: record must be an object",
      };
    } else if (!(Object.getPrototypeOf(record) === Object.prototype)) {
      return {
        success: false,
        data: null,
        error: "Invalid: record must be an object",
      };
    } else {
      if (!Object.hasOwn(record, "day")) {
        return {
          success: false,
          data: null,
          error: "Invalid: record must have day property",
        };
      } else if (!Object.hasOwn(record, "steps")) {
        return {
          success: false,
          data: null,
          error: "Invalid: record must have steps property",
        };
      } else {
        // Value validation
        const day = record.day;
        const steps = record.steps;
        if (!Number.isSafeInteger(day) || day <= 0) {
          return {
            success: false,
            data: null,
            error: "Invalid: day must be a positive safe integer",
          };
        } else {
          if (seenDays.has(day)) {
            return {
              success: false,
              data: null,
              error: `Duplicate day detected: day ${day} already exists`,
            };
          } else {
            seenDays.add(day);
          }
        }
        if (!Number.isSafeInteger(steps) || steps < 0) {
          return {
            success: false,
            data: null,
            error: "Invalid: steps must be a nonnegative safe integer",
          };
        } else if (steps > 50000) {
          return {
            success: false,
            data: null,
            error: "Invalid: steps must not be greater than 50000",
          };
        }
      }
    }
  }
  return {
    success: true,
    data: structuredClone(arr),
    error: null,
  };
}

function calculateTotalSteps(validData) {
  return validData.reduce((total, record) => total + record.steps, 0);
}

function calculateAverageSteps(validData, total) {
  return total / validData.length;
}

function countGoalDays(validData, threshold) {
  let goalDays = 0;

  for (const record of validData) {
    if (record.steps >= threshold) {
      goalDays++;
    }
  }
  return goalDays;
}

function findHighestStepCount(validData) {
  let highestRecord = validData[0].steps;
  for (const record of validData) {
    if (record.steps > highestRecord) {
      highestRecord = record.steps;
    }
  }

  return highestRecord;
}

function processRecords(arr) {
  const result = validateRecords(arr);
  if (result.success === false) {
    return result;
  } else {
    const data = result.data;
    // Now we will store function results
    const totalSteps = calculateTotalSteps(data);
    const averageSteps = calculateAverageSteps(data, totalSteps);
    const goalDays = countGoalDays(data, 10000);
    const highestStepCount = findHighestStepCount(data);

    return {
      success: true,
      data: {
        total: totalSteps,
        average: averageSteps,
        goalDays,
        highestStepCount,
      },
      error: null,
    };
  }
}
function generateReport(arr) {
  console.log("Program Started!");
  const result = processRecords(arr);
  if (result.success === false) {
    console.log(result.error);
  } else {
    console.log(
      `
        Total steps = ${result.data.total}
        Average steps = ${result.data.average}
        Goal-Achieved days = ${result.data.goalDays}
        Highest steps = ${result.data.highestStepCount}
        `,
    );
  }
  console.log("Program Ended.");
}

{
  const records = [
    { day: 1, steps: 8000 },
    { day: 2, steps: 10500 },
    { day: 3, steps: 6500 },
    { day: 4, steps: 12000 },
  ];
  // generateReport(records);
}

{
  const testCases = [
    [
      { day: 1, steps: 8000 },
      { day: 2, steps: 10500 },
      { day: 3, steps: 6500 },
      { day: 4, steps: 12000 },
    ],
    [],
    null,
    [
      { day: 1, steps: 8000 },
      { day: 1, steps: 10500 },
      { day: 2, steps: 6500 },
      { day: 3, steps: 12000 },
    ],
    [
      { day: 1, steps: 9000 },
      { day: 2, steps: 15000 },
      { day: 3, steps: -6500 },
      { day: 4, steps: 1000 },
    ],
    [
      { day: 1, steps: 8000 },
      { day: 2, steps: 50500 },
    ],
    [{ day: 1, steps: 8000 }],
    [
      { day: 1, steps: 0 },
      { day: 2, steps: 0 },
      { day: 3, steps: 0 },
      { day: 4, steps: 0 },
    ],
  ];

  for (let i = 0; i < testCases.length; i++) {
    console.log(`Test Case ${i + 1}`);
    generateReport(testCases[i]);
  }
}
