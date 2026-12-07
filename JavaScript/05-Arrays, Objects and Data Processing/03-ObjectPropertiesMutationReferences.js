/*
-------------------------------------------------
# Objects: Properties, Mutation, and References |
-------------------------------------------------

## Why objects exist?

An array is useful when we have a collection of values.

But consider a fitness user:
- Name : Savi
- Weight: 90 kg
- Age: 22
- Daily goal: 10,000 steps

An array could represent this:
-----------------------------------------
| const user = ["Savi", 90, 22, 10000]; |
-----------------------------------------
But what does user[2] represent? Age? Height? Weight?

The meaning depends on remembering the position of every value.

An object lets us associate named properties with values.
-----------------------
| const user = {      |
|   name: "Savi",     |
|   weight: 90,       |
|   age: 22,          |
|   dailyGoal: 10000, |
| }                   |
-----------------------

Now the code communicates meaning directly:
--------------------------------
| console.log(user.weight);    |
| console.log(user.dailyGoal); |
--------------------------------

> [!REMEMBER]
> An object is a collection of properties, where each property has a key and a value.
> Property keys are strings or symbols.

## Accessing properties
There are two common ways.

** Dot notation
Use dot notation when the property name is known and is a valid identifier.
---------------------------
| const user = {          |
| name: "Alex",           |
| age: 25,                |
| };                      |
|                         |
| console.log(user.name); |
| console.log(user.age);  |
---------------------------

** Bracket notation
------------------------------
| const user = {             |
| name: "Alex",              |
| age: 25,                   |
| };                         |
|                            |
| console.log(user["name"]); |
------------------------------

Bracket notation is useful when the property name comes from a variable.
---------------------------------------
| const property = "age";             |
| console.log(user[property]);  // 25 |
---------------------------------------

Notice the difference:
-------------------------------------------------------------------------------
| user.property   // Looks for a property literally named "property"          |
| user[property]  // Looks for the property whose name is stored in property. |
-------------------------------------------------------------------------------
This distinction becomes extremely useful when processing dynamic data.

## Adding, modifying, and deleting properties
------------------------------------------
| const user = {                         |
|   name: "Alex",                        |
|   age: 25,                             |
| }                                      |
|                                        |
| user.weight = 80;  // Add property     |
| user.age = 26;     // Modify property  |
|                                        |
| delete user.weight; // Delete property |
|                                        |
| console.log(user);                     |
------------------------------------------
Objects are mutable.

> [!IMPORTANT]
> A const binding does not make the object itself immutable.
------------------------------------------
| const user = { age: 25 };              |
| user.age = 26;  // Allowed             |
| // user = { age: 30 };  // Not allowed |
------------------------------------------ 

## Object references
Consider:
---------------------------
| const userA = {         |
|   name: "Alex",         |
|   age: 25,              |
| };                      |
|                         |
| const userB = userA;    |
|                         |
| userB.age = 30;         |
|                         |
| console.log(userA.age); |
| console.log(userB.age); |
---------------------------
Both variable refer to the same object.

The output:
------
| 30 |
| 30 |
------
This is the same reference-sharing behavior we learned with arrays.

## Copying an object
----------------------------------
| const userA = {                |
|   name: "Alex",                |
|   age: 25,                     |
| };                             |
|                                |
| const userB = {...userA};      |
|                                |
| userB.age = 30                 |
|                                |
| console.log(userA.age);  // 25 |
| console.log(userB.age);  // 30 |
----------------------------------
Spread creates a new object and copies its enumerable own properties.

> [!NOTE]
> Enumerable - means able to be counted, listed, or named one by one.

> [!IMPORTANT]
> However, like array spread, this is a shallow copy.
> Consider:
-----------------------------------
| const userA = {                 |
|   name: "Alex",                 |
|   stats: {                      |
|     steps: 8000,                |
|   },                            |
| };                              |
|                                 |
| const userB = { ...userA };     |
|                                 |
| userB.stats.steps = 12000;      |
|                                 |
| console.log(userA.stats.steps); |
| console.log(userB.stats.steps); |
-----------------------------------
> Output:
---------
| 12000 |
| 12000 |
---------
> Even though userB is a new object, the nested stats object is still shared.

*/

// Exercises
// Without running the code, predict the output:

{
  const person = {
    name: "Alex",
    fitness: {
      steps: 8000,
      goal: 10000,
    },
  };

  const copy = { ...person };

  copy.name = "Jordan";
  copy.fitness.steps = 12000;

  console.log(person.name);
  console.log(copy.name);
  console.log(person.fitness.steps);
  console.log(copy.fitness.steps);
}

// Then explain:
// 1. Why does changing copy.name not affect person.name?
// 2. Why does changing copy.fitness.steps affect person.fitness.steps?

/*
Answer here :
Alex
Jordan
12000
12000

1. Because copy is a shallow copy of person with same primitive values but shared nested objects like fitness. Changing primitive values assign with key like name doesnot share reference in both objects.
2. Same reason. But shallow copy creates a new outer object and copies the property values into it.For primitive-valued properties, those values are copied directly. For object-values properties, the references are copied.

*/
