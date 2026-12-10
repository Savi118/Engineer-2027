/*
--------------------------------------------------
# Sorting, Searching, Copying, and  Immutability |
--------------------------------------------------

We'll begin with a common but dangerous JavaScript behavior.

1. sort() - Sorting arrays
Consider:
-------------------------------------
| const numbers = [40, 5, 100, 20]; |
|                                   |
| numbers.sort();                   |
| console.log(numbers);             |
-------------------------------------
A common misconception:
JavaScript's default sort() compares elements as strings, not as numbers.
So the default result is:
--------------------
| [100, 20, 40, 5] |
--------------------

This is lexicographical (string-based) ordering.

For numerical sorting, provide a comparison function:
----------------------------------
| numbers.sort((a, b) => a - b); |
----------------------------------
Ascending:
--------------------
| [5, 20, 40, 100] |
--------------------

Descending:
----------------------------------
| numbers.sort((a, b) => b - a); |
----------------------------------

## How the comparison function works
The comparison callback tells JavaScript how two elements should be ordered.
------------------------------------------------------
| Callback result | Meaning                          |
|-----------------|----------------------------------|
| Negative        | Put a before b                   |
| Positive        | Put b before a                   |
| Zero            | Treat them as equal for ordering |
------------------------------------------------------

For ascending numeric sort:
-------------------
| (a, b) => a - b |
-------------------

If a = 5 and b = 20:
----------------
| 5 - 20 = -15 |
----------------
Negative result means 5 should come before 20.

> [!IMPORTANT]
> sort() mutates the original array.
-------------------------------------------------
| const numbers = [40, 5, 100, 20];             |
|                                               |
| const sorted = numbers.sort((a, b) => a - b); |
| console.log(numbers);                         |
| console.log(sorted);                          |
-------------------------------------------------
> Both variables refer to the same sorted array.
> sort() changes the original array and returns a reference to that same array.
> This matters when the array is shared by multiple parts of our application.

## Sorting without changing the original
------------------------------------------------------
| const numbers = [40, 5, 100, 20];                  |
|                                                    |
| const sorted = [...numbers].sort((a, b) => a - b); |
------------------------------------------------------
Here, spread creates a shallow copy first. Then sort() mutates that new array.

Original:
--------------------
| [40, 5, 100, 20] |
--------------------
Sorted copy:
--------------------
| [5, 20, 40, 100] |
--------------------

> [!IMPORTANT]
> Modern JavaScript also provides toSorted(), which returns a sorted copy without mutating the original:
-----------------------------------------------------
| const sorted = numbers.toSorted((a, b) => a - b); |
-----------------------------------------------------

## Searching with includes() and indexOf()
includes() checks whether an array contains a value.
------------------------------------------------
| const steps = [5000, 8000, 12000];           |
|                                              |
| console.log(steps.includes(8000));  // true  |
| console.log(steps.includes(9000));  // false |
------------------------------------------------

indexOf() returns the index of the first matching value or -1 if it isn't found:
--------------------------------------------
| console.log(steps.indexOf(8000));  // 1  |
| console.log(steps.indexOf(9000));  // -1 |
--------------------------------------------

For objects, these methods check object identity rather than matching object properties.
-----------------------------------------------------
| const users = [{ id: 1 }, { id: 2 }];             |
| console.log(users.includes({ id: 1 }));  // false |
-----------------------------------------------------
The new { id: 1 } object is not the same object reference as the first object in users.

To search by property, use find:
---------------------------------------------------
| const user = users.find(user => user.id === 1); |
---------------------------------------------------

*/

// Exercises
// Exercise 1 - Predict
{
  const numbers = [40, 5, 100, 20];

  numbers.sort();

  console.log(numbers);
}
// What is the output and why?

/*
Answer here :
[100, 20, 40, 5]

.sort() treats element as strings that's why it sort in a lexicographical (string-based) ordering.
*/

// Exercise 2 - Sorting
{
  const numbers = [40, 5, 100, 20];

  const sorted = [...numbers].sort((a, b) => b - a);

  console.log(numbers);
  console.log(sorted);
}
// Predict both arrays and explain why they differ.

/*
Answer here :
[40, 5, 100, 20]
[100, 40, 20, 5]

Both are different because although .sort() mutates the original array but in this program we first make a shallow copy by using spread and then sorted it that's why both array is in different order.
*/

// Exercise 3 - Debugging
{
  const steps = [5000, 12000, 8000];

  const result = steps.sort((a, b) => a - b);

  console.log(result === steps);
}
// What will it print, and why?

/*
Answer here :
true 

Because .sort() mutates the original array so means result and steps still store the same array rather than just a shallow copy.
Two differents arrays in comparison always return false even if the values and length are the same but in this case both store the same array reference in memory.
*/

// Exercise 4 - Searching
{
  const users = [
    { id: 1, name: "Alex" },
    { id: 2, name: "Jordan" },
  ];

  const result = users.includes({ id: 1, name: "Alex" });
}
// Will the result be true or false? Explain the reason.

/*
Answer here :
false

Because { id: 1, name: 'Alex' } inside includes() holds different object reference than the one inside users array. 
*/

/*
Exercise 5 - Engineering judgement
We have an array of fitness records used by multiple components in a React application.
We want to display them in descending order of steps, but we must not alter the original data.
What approach would we use and why?
- We will use spread to make a shallow copy and then sort that array with (a, b) => b - a to show descending order of steps.

*/

/*
## What does immutability mean?
Immutability means not changing an existing value or data structure after it has been created.

Instead of modifying the original, we create a new value containing the desired changes.

Consider:
--------------------------------------
| const steps = [5000, 8000, 12000]; |
| steps.push(15000);                 |
--------------------------------------
This modifies the existing array.

An immutable approach:
-------------------------------------------
| const steps = [5000, 8000, 12000];      |
| const updatedSteps = [...steps, 15000]; |
-------------------------------------------

Now the original array remains unchanged.
--------------------------------------------------
| Mutation                                       |
| -----------------------------                  |
| | Original array → Modified |                  |
| -----------------------------                  |
|                                                |
| Immutable update                               |
| ------------------------------                 |
| | Original array → New array |                 |
| ------------------------------                 |
|                                                |
| Original data remains available and unchanged. |
--------------------------------------------------

## Why immutability matters in React
Imagine a component's state contains:
--------------------------------------
| const [user, setUser] = useState({ |
|   name: "Alex",                    |
|   fitness: {                       |
|     steps: 8000,                   |
|   },                               |
| });                                |
--------------------------------------

Now suppose we directly mutate the object:
-------------------------------
| user.fitness.steps = 12000; |
| setUser(user)               |
-------------------------------
The state variable still refers to the same outer object.

> [!IMPORTANT]
> React commonly uses reference identity to determine whether a state update represents a new value.
> Passing the same reference back can cause React to skip an update.

A better approach creates new references:
------------------------
| setUser({            |
|   ...user,           |
|   fitness: {         |
|     ...user.fitness, |
|     steps:12000      |
|   },                 |
| });                  |
------------------------
Here, both the outer object and nested fitness object are new.

> [!IMPORTANT]
> If we are changing nested data immutably, we need new references along the path to the changed property.

## Shallow copy vs deep copy
Consider:
---------------------------------
| const original = {            |
|   name: "Alex",               |
|   fitness: {                  |
|     steps: 8000               |
|   }                           |
| };                            |
|                               |
| const copy = { ...original }; |
---------------------------------

What was copied?
-------------------------------------------
| Original object                         |
| ---------------------                   |
| | name: "Alex"      |                   |
| | fitness:          |                   |
| |   --------------- |                   |
| |   | steps: 8000 | |                   |
| |   --------------- |                   |
| ---------------------                   |
|       Spread creates a new outer object |
| Copy object                             |
| --------------------------------------  |
| | name: "Alex"                       |  |
| | fitness:                           |  |
| |   -------------------------------- |  |
| |   | same nested object reference | |  |
| |   -------------------------------- |  |
| --------------------------------------  |
-------------------------------------------
The outer object is new , but the nested object is shared.

Therefore:
-------------------------
| copy.name = "Jordan"; |
-------------------------
doesn't affect original.name.
But:
------------------------------
| copy.fitness.steps = 12000 |
------------------------------
does affect original.fitness.steps.

> [!REMEMBER]
> A shallow copy copies the first layer of property values.
> When a property contains a reference to another object, that reference is copied - not the nested object itself.

## Deep copy
A deep copy duplicates nested data structures too.

Modern JavaScript provides:
-------------------------------------------
| const copy = structuredClone(original); |
-------------------------------------------
This can deep-clone many common data types, including nested objects and arrays, but it does not support every JavaScript value. For example, functions cannot be clones with structuredClone().

For ordinary application state, we often don't need a full deep copy.
A targeted immutable update is usually clearer and more efficient.

*/

// Exercise
// Exercise 1 - Predict
{
  const original = {
    name: "Alex",
    fitness: {
      steps: 8000,
    },
  };

  const copy = { ...original };

  copy.name = "Jordan";
  copy.fitness.steps = 12000;

  console.log(original.name);
  console.log(original.fitness.steps);
}
// Predict both outputs and explain why.

/*
Answer here :
Alex
12000

Because copy only create a outer object's shallow copy nested object still shares same reference memory.
*/

// Exercise 2 - React State
// Why is this potentially problematic?
{
  // user.fitness.steps = 12000;
  // setUser(user);
}
// Explain what reference identity has to do with it?

/*
Answer here :
Becuase when we are setting the nested object and passing it in setState it doesn't update because it referes to the old object which had old values and data.
To approach it we should use shallow copy with new data which we wanted so in setState the new data merges to the currentState and carries old data as well as.

*/

/*
Exercise 3 - Immutable update
Without running code, explain how you would create a new object that:
- Keeps the original name.
- Keeps any other existing user properties.
- Changes fitness.step to 12000.
- Does not mutate the original outer object or nested fitness object

You can write code if you want, but explain the reference changes.

*/
{
  /* 
  Answer here :
  We can do it in two different ways although we would do the first approach in code because it is more better to handle because most of the time we didn't need whole object to be deep copy.
  First we create a shallow copy of that outer object and then we will also assign it with a shallow copy of nested fitness object inside it.
  after that we can easily change nested part without mutating the original array.
  While in second approach i can easily use structuredClone(array) to make a deep copy and then update it.
  */

  const original = {
    name: "Savi",
    fitness: {
      steps: 10000,
    },
  };

  // First approach
  const copy = {
    ...original,
    fitness: {
      ...original.fitness,
    },
  };

  copy.fitness.steps = 12000;

  console.log(original);
  console.log(copy);

  // Second approach
  const deepCopy = structuredClone(original);
  deepCopy.fitness.steps = 12000;
  console.log("deepCopy: ", deepCopy);
}

/*
Exercise 4 - Engineering judgement
You have an array of 100 fitness records, each containing several nested objects.
You want to update the steps value in one record.

Would you deep-clone the entire array, mutate the existing record, or create a new array and new references only for the changes path? Explain your reasoning.

- I will create a new array and new references only for the changed path.
Becuase mutating made me loose data and deep cloning other 99 records is useless and make the program slow. To avoid this we can just create a new array and new reference for tha changes path. and we can update that path and then save it.

*/

// Exercise 5 - Debug this code
{
  const records = [
    {
      day: 1,
      fitness: {
        steps: 8500,
      },
    },
    {
      day: 2,
      fitness: {
        steps: 12000,
      },
    },
    {
      day: 3,
      fitness: {
        steps: 4500,
      },
    },
  ];

  const sortedRecords = [...records];

  sortedRecords.sort((a, b) => b.fitness.steps - a.fitness.steps);

  sortedRecords[0].fitness.steps = 20000;

  console.log(records[1].fitness.steps);
  console.log(sortedRecords[0].fitness.steps);
}

/* 
Answer these:
1. What will the first output be?
- 20000

2. What will the second output be?
- 20000

3. Why did spreading the array not protect the nested objects?
- Because the nested objects inside both array are same reference.

4. How would you fix the code so that sorting and updating the first sorted record don't mutate the original data?
- After sorting the shallow-copied array, i replace the the target sorted object with a new object and new fitness nested object before updating steps. 

5. Would you deep-clone all the records or selectively copy the relevant data? Explain your decision.
- I would selectively copy the relevant data. Because it would waste to deep clone entire array it waste the memory and also it would make program longer and slower.
*/
