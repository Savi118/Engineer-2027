/*
----------------------------------------------
# Debugging, Edge Cases and Data Reliability |
----------------------------------------------

We've learned how to process arrays and objects using loops and array methods.
Now we'll examine a more important engineering question:

What happens when the data isn't what your code expects?

Code that works with ideal input isn't necessarily reliable.
Real application encounter empty arrays, missing properties, invalid values, unexpected types and duplicate records.

To identify these problems, understand why they happen, and decide where they should be handled.

## Empty arrays
Consider:
-------------------------------------------------
| const steps = [];                             |
|                                               |
| const total  = steps.reduce((sum, value) => { |
|   return sum + value;                         |
| }, 0);                                        |
|                                               |
| console.log(total);                           |
-------------------------------------------------
Output:
-----
| 0 |
-----
This works because we supplied an initial accumulator value.

But consider:
-------------------------------------------------
| const total  = steps.reduce((sum, value) => { |
|   return sum + value;                         |
| });                                           |
-------------------------------------------------
This throws a TypeError.

Why?
Without an initial value, reduce() tries to use the first array element as its initial accumulator.
An empty array has no first element.

> [!ENGINEERING]
> If an array may be empty, provide an initial value or explicitly handle the empty case.

** Other empty-array behavior
----------------------------------------------------------
| const values = [];                                     |
|                                                        |
| console.log(values.map(x => x * 2));      // []        |
| console.log(values.filter(x => x > 10));  // []        |
| console.log(values.find(x => x > 10));    // undefined |
| console.log(values.some(x => x > 10));    // false     |
| console.log(values.every(x => x > 10));   // true      |
----------------------------------------------------------

> [!REMEMBER]
> The unusual every() result:
> - It returns true for an empty array because no element violates the condition.
> This can be logically but surprising in application code.

> [!EXAMPLE]
> If an application requires at least one fitness record, this check is insufficient:
-----------------------------------------------
| records.every(record => record.steps >= 0); |
-----------------------------------------------
> An empty array passes.
> We must separately check the records exist.

## Missing properties and unexpected data
Supporse our code expects:
--------------------
| const record = { |
|   day: 1,        |
|   fitness: {     |
|     steps: 8500  |
|   },             |
| };               |
--------------------

But receives:
--------------------
| const record = { |
|   day: 2         |    
| };               |
--------------------

Then:
--------------------------------------
| console.log(record.fitness.steps); |
--------------------------------------
throws an error because record.fitness is undefined.

Optional chaining can prevent the property-access error:
---------------------------------------
| console.log(record.fitness?.steps); |
---------------------------------------
Output:
-------------
| undefined |
-------------

> [!IMPORTANT]
> But notice something:
> Optional chaining prevents a crash; it does not validate the data.

If our application needs a numeric step count, undefined is still invalid.

> [!EXAMPLE]
----------------------------------------
| const steps = record.fitness?.steps; |
| if (!Number.isFinite(steps)) {       |
|   console.log("Invalid step count"); |
| }                                    |
----------------------------------------
> This checks whether steps is a finite number.

## Invalid numeric data
Consider:
-----------------------------------
| const records = [               |
|   { day: 1, steps: 8500 },      |
|   { day: 2, steps: "12000" },   |
|   { day: 3, steps: undefined }, |
|   { day: 4, steps: NaN }        |
| ];                              |
-----------------------------------
A calculation like this can produce surprising results:
---------------------------------------------------
| const total = records.reduce((sum, record) => { |
|   return sum + record.steps;                    |
| }, 0);                                          |
---------------------------------------------------
Potential behavior:
- 8500 + "12000" produces "850012000" because + can concatenate strings.
- Adding undefined produces NaN.
- Once the accumulater becomes NaN, later addition remain NaN.

The array itself is valid JavaScript. But the data is inconsistent with the assumption of the calculation.

Before processing, we should decide what our program considers valid.

For step counts, a reasonable validation rule might be:
-----------------------------------------------------------
| Number.isSafeInteger(record.steps) && record.steps >= 0 |
-----------------------------------------------------------
That checks:
- The value is an integer.
- It is safely respresentable.
- It is nonnegative.

Whether a value such as - or an unusually high step count is acceptable is an application-level decision.

## Sorting with invalid values.
Consider:
----------------------------------------------
| const records = [                          |
|   { day: 1, steps: 8000 },                 |
|   { day: 2, steps: undefined },            |
|   { day: 3, steps: 12000 }                 |
| ];                                         |
|                                            |
| records.sort((a, b) => b.steps - a.steps); |
----------------------------------------------

When the comparator encounters undefined, subtraction produces NaN.

A comparator returning NaN is treated like returning zero for sorting purposes, meaning the comparison doesn't establish an ordering between those elements.

This can result in surprising ordering behavior.

> [!ENGINEERING]
> Validate or normalize the values being sorted.
> A comparator should establsih a consistent ordering for the data it receives.

## Duplicate records and assumptions
Suppose:
-------------------------------
| const records = [           |
|   { day: 1, steps: 8500 },  |
|   { day: 1, steps: 12000 }, |
|   { day: 2, steps: 10000 }  |
| ];                          |
-------------------------------
Is this valid?
That depends on the application.

If each record represents a unique day, duplicate day values may be a data-integrity problem.

If each record represents a seperate activity session, duplicates could be perfectly valid.

This is why engineers distinguish:
- Data structure validity: Is the value shaped correctly?
- Data type validity: Are its properties the expected types?
- Business rule validity: Does it make sense according to the application's rules?

A record can pass type validation but still violate a business rule.

## Defensive processing vs defensive validation
Consider a function:
------------------------------------------------
| function calculateTotalSteps(records) {      |
|   if (!Array.isArray(records)) {             |
|     return null;                             |
|   }                                          |
|                                              |
|   if (records.length === 0) {                |
|     return 0;                                |
|   }                                          |
|                                              |
|   return records.reduce((total, record) => { |
|     return total + record.steps;             |
|   }, 0);                                     |
|                                              |
| }                                            |
------------------------------------------------
This validates that the input is an array and handles empty input.

But it still assumes each record contains a valid numeric steps property.

You have two broad approaches:
Approach A - Validate at the boundary
When data enters your application, validate its structure and types.
Then internal functions can rely on those guarantees.

Approach B - Validate inside every processing function
Each function check its own input before processing.

Neither approach is universally correct.
In production systems, you often combine them:
Validate untrusted external data at the boundary, and enforce critical function preconditions where needed.

*/

// Debugging Assessment
// Exercise 1 - Empty array
{
  const values = [];

  const result = values.reduce((total, value) => {
    return total + value;
  });

  console.log(result);
}
// - What happens?
// - Why?
// - How would you fix it if the desired result for an empty array is 0?

/*
Answer here :
TypeError because initial value is not assigned for accumulator and when it tries to assign first index value of array as a initial value it is empty.
*/

// Exercise 2 - Type inconsistency
{
  const records = [
    { day: 1, steps: 8000 },
    { day: 2, steps: "10000" },
    { day: 3, steps: 5000 },
  ];

  const total = records.reduce((sum, record) => {
    return sum + record.steps;
  }, 0);

  console.log(total);
}
// - Predict the output.
// - Explain exactly when the calculation stops behaving like numeric addition.
// - What validation would you introduce?

/*
Answer here :
8000100005000
When the reduce() encounter day steps it stop behaving like numeric addition because steps are stored in string type.
I would check for step count is non-negative and isSafeInteger. it would check each thing and if it encounter string or NaN or decimal numbers it would give false as a return. 
*/

// Exercise 3 - Missing nested property
{
  const records = [
    { day: 1, fitness: { steps: 8000 } },
    { day: 2 },
    { day: 3, fitness: { steps: 12000 } },
  ];

  const result = records.map((record) => record.fitness.steps);

  console.log(result);
}
// - What happens?
// - Would optional chaining alone solve the data-quality problem?
// - What should the program do if every record is required to have a valid step count?

/*
Answer here :
TypeError because in day 2 nested properties is undefined.
No optional chaining just solve the program crashing issue. It would still return undefined for the day 2.
We can do two things first a validate step count and if undefined or NaN or string type is encountered then stop the exection and return a error, or we can filter out the invalid value and process the valid values. 
*/

// Exercise 4 - Misleading every()
{
  const records = [];

  const valid = records.every((record) => record.steps >= 0);

  console.log(valid);
}
// - What does it print?
// - Why might this be dangerous in an application?
// - How would you check both that records exist and that all records are valid?

/*
Answer here :
true
It's because every() checks for elements which violates the condition. If none of the element violates the condition it return true, for empty array it's always return true.
We can combine the non-empty length check with every to prevent the misleading every().
*/

// Exercise 5 - Sorting reliablity
{
  const steps = [8000, undefined, 12000, 5000];

  const sorted = [...steps].sort((a, b) => b - a);

  console.log(sorted);
}
// - Why is this comparator unreliable for the supplied data?
// - What should happen to invalid values in a production application: reject them, filter them out, or place them last?
// - Explain your chosen policy.

/*
Answer here :
Because arithmetic with undefined produces NaN as a result and in sort() when comparator return NaN it treats as 0 and no swap happen and it blocked the swap.
In a production application it would depend on rules what should be done to invalid values.
Like in a biling and strict validations rules then we should reject them, in a analytics application it would be filter out.
Reject invalid values at the data boundary if every entry represents a required daily record—otherwise, filter them out before sorting so downstream math (like averages or totals) never breaks.

*/

/* Exercise 6 - Engineering judgement
You're building a fitness analytics function that receives records from a database.

Some records may be malformed.

Should your function:
1. Silently skip invalid records?
2. Throw an error?
3. Return a structured result containing valid data and validation errors?
4. Trust the database and process everything directly?
Explain which approach you'd choose and why. There isn't one universally correct answer; I'm evaluating your engineering reasoning.

- I would return a structured result containing valid data and validation errors because valid data use to return or execute the task and validation errors help me to find bug solve issues and make my program more better.
*/
