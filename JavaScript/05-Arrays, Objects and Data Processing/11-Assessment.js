/* 
------------
# Question |
------------

## Code Review Questions
- Use Fitness Records Analyzer as the reference.

Answer in your own words.


** Q1. Validation architecture

Why did you separate validateRecords() from the statistical functions?
What problems might occur if every statistical function independently validated all records?
- We seperate validateRecords() because there are so many statistical functions in program and if each of them independently validate records it would be so much work load on program and same chunk of code is being reused multiple times for the same kind of result so making a seperate function which only work is to validate records and filter our validRecords and invalidRecords and message if something went wrong it would be better for program and efficiency of code becomes better.
However, performance improvement is not guaranteed in every architecture. The important benefit is that validation happens at a defined boundary.

** Q2. Partial validation

Your validator returns validRecords and invalidRecords.
Explain why this approach can be more useful than rejecting the entire dataset when one record is malformed.
What risk does partial validation introduce?
- Returning validRecords and invalidRecords is useful because for one malformed record in the entire dataset doesn't mean the entire dataset is malformed although single record can make things complicated, if we pass the dataset into statistical functions without validating data it causes unexpected output which we doesn't want our end user to experience.
Partial validation causes confusion like in dataset some records gone missing and user or developer have no idea what happen to them this causes a information lack validation we just passed the data which we needed and avoided the one which didn't intend to use but in real life application we also have to give information data if something wrong happen if we didn't store the reason or bad data we wouldn't be able to tell user that why some records are missing or what happened in program.

** Q3. Duplicate records

Your current implementation uses a Set to track duplicate days.
Explain:
1. Why is a Set useful here?
2. What is the expected average lookup complexity for Set.has()?
3. What policy should apply when the first record for a day is invalid but a later record for that same day is valid?
- Set makes the collection that stores only unique value of any type, and it automatically ignores duplicate and make checking whether an item exists significantly faster.
The expected average lookup complexity for Set.has() is O(1)(constant time).
First in this program we didn't set any policy which record to be valid or invalid in the scenario of dulicate records although we should consider the valid record in those duplicate values to pick and use them as the valid data and remove the invalid data whether its come first or last no matter we try in future to make that kind of changes so the program filters out duplicate and take the valid one and remove the invalid. 

** Q4. Empty datasets

Your calculateAverageSteps() returns 0 when there are no records.
Is that a mathematical average, or a fallback value chosen by your application?
What alternative return value could communicate the absence of data more accurately?
- No 0 is not a mathematical average although we didn't want our user to be confused that's why we returning the 0 not undefined. undefined could communicate the absence of data more accurately.

** Q5. Immutable update

Explain exactly which references are new after this operation:
-----------------------------------------------------------------
| const updatedRecord = { ...existingRecord, steps: newSteps }; |
|                                                               |
| const updatedRecords = validRecords.map((record) =>           |
|   record.day === day ? updatedRecord : record                 |
| );                                                            |
-----------------------------------------------------------------
Which references remain shared?

- Both the updateRecord and updateRecords are new references after this operation.
But the other records except updateRecord in updateRecords are remain shared.

** Q6. Sorting

Why does this avoid mutating the original array?
return [...validRecords].sort((a, b) => b.steps - a.steps);
Does this create completely independent record objects?
Explain the difference between copying the array and copying every object inside it.
- Spread makes a shallow copy of original array that's why using spread with .sort doesn't mutate the original array instead it return a array which is being sorted.
No records are still share the same references because spread only make shallow copy array not a deep copy.
Copying the array means making a shallow copy which still hold the same nested object reference or values, while copying every object inside it means a deep copy or structured clone of array which make both array and their nested objects a different reference than the original one.  

*/

// ## Output Prediction
// Don't execute the code yet. Predict the result first.
// ** Q7
{
  const records = [
    { day: 1, steps: 5000 },
    { day: 2, steps: 10000 },
    { day: 3, steps: 15000 },
  ];

  const result = records
    .filter((record) => record.steps >= 10000)
    .map((record) => record.day);

  console.log(result);
}

/*
Answer here :
[2, 3]
*/

// ** Q8
{
  const values = [10, 20, 30];

  const result = values.reduce((acc, value) => {
    acc.push(value * 2);
    return acc;
  }, []);

  console.log(result);
  console.log(values);
}
// Explain why the original array remains unchanged.

/*
Answer here :
[20, 40, 60]
[10, 20, 30]

Because .reduce() returns a accumulated value in this we are returning a new array in which the doubled values of the old values are being pushed and both hold different reference that's why original one doesn't changed.  
*/

// ** Q9
{
  const records = [
    { day: 1, fitness: { steps: 5000 } },
    { day: 2, fitness: { steps: 10000 } },
  ];

  const copy = [...records];

  copy[0].fitness.steps = 20000;

  console.log(records[0].fitness.steps);
  console.log(copy[0].fitness.steps);
}
// Explain the reference relationship.

/*
Answer here :
20000
20000

Shallow only makes a shallow copy which means the outer array holds different references but still shares the same references of the nested objects that's why changing in either original or copy array shares the same changes in both of them.
*/

// ## Debugging Challenge
// Find and explain the problems in this function. Do not rewrite it immediately.
{
  function calculateAverage(records) {
    const total = records.reduce((acc, record) => {
      acc + record.steps;
    }, 0);

    return total / records.length;
  }
}

/*

Questions :
1. What is wrong with the callback?
- explicit return is not mentioned in the callback that's why it gives undefined as output.

2. What will total become?
- NaN because explicit return is not there so the total became undefined and dividing undefined with a number returns NaN.

3. What happens if records is empty?
- It still returns NaN because .reduce returns 0 because the array has no element,the callback never runs and return initial value but 0 / 0 returns NaN.

4. What validation assumptions does this function make?
- That the array of records passed to this function has -
1. records is an array.
2. Each record is a non-null object.
3. Each record has a numeric steps property.
4. The step values are suitable for arithmetic.
5. The collection contains at least one record if a meaningful average is expected.


5. How would you correct it while keeping its responsibilities focused?
- First i'm adding a validator function and use to refined the data into groups like validData and invalidData with reasons and use only valid one into processing then add a edge case where length of validData is 0 then return with 0 then add a explicit return in .reduce() callback.

Part 4 — Independent Engineering Reflection
Write a short explanation answering:

"What did I understand about JavaScript data processing during project implementation that I didn't understand before?"

Include:
* One concept you initially misunderstood.
* One bug or edge case you learned to recognize.
* One engineering decision you made in your project.
* One concept you still want to revise.

- I initially misunderstood about pseudocode that it's just a comments which helps in understanding the program line but now i understand that it is description of algorithm used to simplified the logic building using program-like structure and then it is easy to write program.

I learned to filter out data into groups which in start i didn't recognize now i now how to handle errors while keeping the data clean and learn to pass a single type of data in return so it goes same in entire program return type.

I choose to build rules of the application what our application do and how i wanted to store and display data.

Although every topic i will revised so i can clear each topics inside my mind by time not now i will visit every cases so i can learn each thing. But one concept is Debugging i still want to practice it more and more.

*/
