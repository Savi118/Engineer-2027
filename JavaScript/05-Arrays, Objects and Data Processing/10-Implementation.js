/*
-----------------------------------------------------------------
# Arrays, Objects and Data Processing Implementation Assessment |
-----------------------------------------------------------------

## Fitness Records Analyzer

Our assignment is to build a Fitness Records Analyzer that accepts or processes fitness records and produces useful statistics.

Requirements:
- Store multiple daily records as objects inside an array.
- Validate the record structure and step-count data.
- Calculate total and average steps.
- Count goal-achievement days.
- Find the highest-activity record.
- Filter low-activity records.
- Check whether any day reached a target.
- Check whether all records satisfy a chosen condition.
- Sort records by step count without mutating the original array.
- Support an immutable update to one record.
- Handle empty or malformed input according to an explicit policy.

We should implement it independently.
*/

// In this code i will going to mention steps one by one with the numbering so anyone can understand how i goes from start to end

// Step 1 - Dividing task
// I divide my task into four major operation - Input | Validation | Processing | Output

// Input
// Step 2 - Making a dummy data pattern.
// Dummy data
// - This pattern i will going to store the data after input we will add input task in the end because first we need to add logics what will happen with the data during validation, processing, and output.
const records = [
  { day: 1, steps: 10000 },
  { day: 2, steps: 8000 },
  { day: 3, steps: 12000 },
  { day: 4, steps: 50000 },
  { day: 5, steps: 10000 },
  { day: 6, steps: -500 },
  { day: 7, steps: 12000 },
];

// Validation

// Step 3 - Establishing the rules for validation
// First we need to think what valid data we should accept for our analyzer.
// 1. An non-empty array - It should be reported and not treated as a invalid input.
// 2. Each element should be a object with atleast two properties day and steps.
// 3. records[i].steps should be a non-negative and safe integer and a max value should be - 50000.
// 4. null , string values, negative values, missing steps, missing days should be reported.
// 5. day should be a non-negative , non-zero, safe integer.
// 6. Validator should return a valid records alongside validation errors with valid values rather than rejecting it.
// 7. No multiple records of same day.

// Step 4 - Defining structure how to store data after validation
{
  /*
  validateRecords = {
    validRecords: [{ day: 1, steps: 2000 }],
    invalidRecords: [
      {
        index: 0,
        record: { day: -1, steps: "2000" },
        reason: ["Day is negative", "Steps are string type"],
      },
    ],
  };
  // In this structure we are going it in our validation function to store refined data of our input and the validateRecords.validRecords[i].properties are going to our processing data and invalid data will be shown inside output for knowing the data are invalid.
  */
}
// Step 5 - Now we will make a pseudocode to define structure and how our code works.
{
  // Pseudocode is a language-independent description of an algorithm using simplified programming-like steps. It isn't necessarily executable code or part of the final program.
  /*
RECEIVED input

1.
IF input is not an array
        REPORT invalid input
        STOP

2.
IF input is empty
        RETURN no records available
         

3.
CREATE validRecords
CREATE invalidRecords

4.
FOR EACH record in input

        CREATE errors for current record
        
        IF record is not a object.
                ADD type error
        ELSE
                CHECK record structure 
                        CHECK record has atleast 2 properties named day and steps 
                                IF record structure is invalid
                                        ADD error to errors
                CHECK day validity
                        CHECK day is non-negative, non-zero and safe-integer
                                IF day is invalid
                                        ADD error to errors
                CHECK steps validity
                        CHECK steps is non-negative, safe-integer and maximum 50000
                                IF steps is invalid
                                        ADD error to errors
                
        IF errors are empty
                ADD record to validRecords 
        ELSE
                ADD record, index, and errors to invalidRecords

5.
RETURN validRecords and invalidRecords
*/
}

// Step 6 - Now declaring function based on pseudocode
function validateRecords(input) {
  // Check is input array or not?
  if (!Array.isArray(input)) {
    return { validRecords: [], invalidRecords: [], message: "Invalid records" };
  }

  // Check is input empty?
  if (input.length === 0) {
    return {
      validRecords: [],
      invalidRecords: [],
      message: "No records available.",
    };
  }

  const validRecords = [];
  const invalidRecords = [];
  const seenDays = new Set(); // Track unique valid days

  for (let i = 0; i < input.length; i++) {
    const record = input[i];
    const errors = [];

    // Type check
    if (
      typeof record !== "object" ||
      record === null ||
      Array.isArray(record)
    ) {
      errors.push("Type Error: Record is invalid type.");
    } else {
      // Structure check
      if (Object.keys(record).length === 0) {
        errors.push("Structure Error: Record did not have any data.");
      }
      const hasDay = Object.hasOwn(record, "day");
      const hasSteps = Object.hasOwn(record, "steps");
      if (!hasDay) {
        errors.push("Structure Error: Record did not have day.");
      }
      if (!hasSteps) {
        errors.push("Structure Error: Record did not have steps.");
      }

      // Day validity check
      const isDayValid =
        hasDay && Number.isSafeInteger(record.day) && record.day > 0;

      if (!isDayValid) {
        errors.push("Data Error: Day is invalid.");
      } else if (seenDays.has(record.day)) {
        // 2. Flag duplicate if this valid day already appeared earlier
        errors.push(
          `Duplicate Error: Record for day ${record.day} already exists.`,
        );
      }

      // Steps validity check
      if (!Number.isSafeInteger(record.steps) || record.steps < 0) {
        errors.push("Data Error: Steps are invalid.");
      } else if (record.steps > 50000) {
        errors.push("Data Error: Steps count is over limit.");
      }

      if (errors.length === 0) {
        seenDays.add(record.day);
      }
    }
    if (errors.length === 0) {
      validRecords.push(record);
    } else {
      invalidRecords.push({ index: i, record, errors });
    }
  }

  return { validRecords, invalidRecords, message: null };
}

// Step 7 - Check the valid responses edge cases
{
  // console.dir() is a JavaScript method that displays an interactive, hierarchical list of all properties for a specified object.
  // console.dir(validateRecords([]), { depth: null });
  // console.dir(validateRecords([{ day: 1, steps: 1000 }]), { depth: null });
  // console.dir(validateRecords([{ day: 0, steps: -1 }]), { depth: null });
  // console.dir(validateRecords([null]), { depth: null });
  // console.dir(validateRecords([{}, { day: 2, steps: 500 }]), { depth: null });
  // console.dir(validateRecords([{ day: 1, steps: 50001 }]), { depth: null });
}

// Processing
// Step 8 - Start processing the valid records

// Step 9 - Calculate total steps
function calculateTotalSteps(validRecords) {
  if (validRecords.length === 0) return 0;

  return validRecords.reduce((total, record) => total + record.steps, 0);
}

// Step 10 - Calculate average steps
function calculateAverageSteps(validRecords) {
  if (validRecords.length === 0) return 0;

  const total = calculateTotalSteps(validRecords);

  return total / validRecords.length;
}

// Step 11 - Count goal days
function countGoalDays(validRecords) {
  let goalDays = 0;

  for (const record of validRecords) {
    if (record.steps >= 10000) {
      goalDays++;
    }
  }
  return goalDays;
}

// Step 12 - Find highest activity record
function findHighestActivity(validRecords) {
  if (validRecords.length === 0) return null;

  let highestRecord = validRecords[0];
  for (const record of validRecords) {
    if (record.steps > highestRecord.steps) {
      highestRecord = record;
    }
  }

  return highestRecord;
}

// Step 13 - Filter low activity records
function filterLowActivity(validRecords, threshold) {
  return validRecords.filter((record) => record.steps < threshold);
}

// Step 14 - Check for if record reached a target or not
function hasReachedTarget(validRecords, target) {
  return validRecords.some((record) => record.steps >= target);
}

// Step 15 - Check whether every record satisfies a chosen condition.
function allRecordsMeetCondition(validRecords, threshold) {
  if (validRecords.length === 0) return false;
  return validRecords.every((record) => record.steps >= threshold);
}

// Step 16 - Sort records without mutation
function sortRecordsBySteps(validRecords) {
  return [...validRecords].sort((a, b) => b.steps - a.steps);
}

// Step 17 - Immutable update
function updateRecordSteps(validRecords, day, newSteps) {
  const existingRecord = validRecords.find((record) => record.day === day);

  if (!existingRecord) {
    return [...validRecords];
  }

  const updatedRecord = { ...existingRecord, steps: newSteps };

  return validRecords.map((record) => {
    return record.day === day ? updatedRecord : record;
  });
}

// Step 18 - Design the integration function
function analyzeFitnessRecords(input) {
  const validate = validateRecords(input);

  const validRecords = validate.validRecords;
  const invalidRecords = validate.invalidRecords;

  const totalSteps = calculateTotalSteps(validRecords);
  const averageSteps = calculateAverageSteps(validRecords);
  const goalDays = countGoalDays(validRecords);
  const highestActivity = findHighestActivity(validRecords);
  const lowActivityRecords = filterLowActivity(validRecords, 5000);
  const reachedTarget = hasReachedTarget(validRecords, 15000);
  const allMeetMinimum = allRecordsMeetCondition(validRecords, 5000);

  return {
    summary: {
      totalSteps,
      averageSteps,
      goalDays,
      highestActivity,
      lowActivityRecords,
      reachedTarget,
      allMeetMinimum,
    },
    validation: {
      validRecords,
      invalidRecords,
      message: validate.message,
    },
  };
}

// Step 19 - Edge cases
{
  // Case 1: Normal input
  const input1 = [
    { day: 1, steps: 10000 },
    { day: 2, steps: 8000 },
    { day: 3, steps: 15000 },
  ];

  // Case 2: Empty input
  const input2 = [];

  // Case 3: Partially invalid input
  const input3 = [
    { day: 1, steps: 10000 },
    { day: 2, steps: -500 },
    { day: 3, steps: 12000 },
  ];

  console.dir(analyzeFitnessRecords(input1));
  console.dir(analyzeFitnessRecords(input2));
  console.dir(analyzeFitnessRecords(input3));
}

// Output
console.dir(analyzeFitnessRecords(records), { depth: null });
