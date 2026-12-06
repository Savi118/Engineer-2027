/*
----------------------------
# Non-Primitive Data Types |
----------------------------

## Non-Primitive values

Imagine we needs to store all the information about a user for a fitness management application.
We could create separate variables:
----------------------
| let name = "Savi"; |
| let age = 22;      |
| let weight = 80.4; |
| let steps = 10000; |
----------------------
But as an application grows, managing hundreds of separate variables becomes inconvenient.

We need a way to group related information.

### Objects
An object stores related data using properties.
-------------------
| let user = {    |
|   name: "Savi", |
|   age: 22,      |
|   weight: 80.5, |
|   steps: 10000  |
| };              |
-------------------
Here:
* user is a variable.
* The object contains properties.
* Each property has a key and a value.

We can access properties using dot notation:
-----------------------------
| console.log(user.name);   |
| console.log(user.weight); |
-----------------------------
Output:
---------
| Savi  |
| 80.5  |
---------
We can also use bracket notation:
------------------------------
| console.log(user["name"]); |
------------------------------

** Objects are mutable
Unlike primitive values, objects can have their properties changed.
----------------------------
| let user = {             |
|   name: "Savi",          |
|   weight: 80.5,          |
| };                       |
|                          |
| user.weight = 82;        |
|                          |
| console.log(user.weight) |
----------------------------
Output:
------
| 82 |
------

The object was modified.

### Arrays
An array stores an ordered collection of values.
------------------------------------------------
| let dailySteps = [8000, 10000, 7500, 12000]; |
------------------------------------------------
Each element has an index.

** JavaScript arrays use zero-based indexing.
-----------------
| Index | Value |
|-------|-------|
| 0     | 8000  |
| 1     | 10000 |
| 2     | 7500  |
| 3     | 12000 |
-----------------

* Access an element:
-------------------------------
| console.log(dailySteps[0]); |
-------------------------------
Output:
--------
| 8000 |
--------

* Modify an element:
-------------------------
| dailySteps[0] = 9000; |
-------------------------

* Add an element:
---------------------------
| dailySteps.push(15000); |
---------------------------

> [!IMPORTANT]
> Arrays are objects in JavaScript
-----------------------------------
| console.log(typeof dailySteps); |
-----------------------------------
> Output:
----------
| object |
----------
> To specifically check whether something is an array, use:
-------------------------------------------
| console.log(Array.isArray(dailySteps)); |
-------------------------------------------
> Output:
--------
| true |
--------

### Functions
Functions are also object in JavaScript.
----------------------------------------
| function calculateCalories(weight) { |
|   return weight * 2;                 |
| }                                    |
----------------------------------------

We can inspect:
------------------------------------------
| console.log(typeof calculateCalories); |
------------------------------------------
Output:
------------
| function |
------------

Functions are special callable objects.

## Primitive vs Non-Primitive

### Distinction
----------------------------------------------
| Primitive values                           |
|--------------------------------------------|
| - Immutable.                               |
| - Assignment copies the primitive value.   |
| - Example: number, string, boolean.        |
|--------------------------------------------|
| Non-Primitive(Objects)                     |
|--------------------------------------------|
| - Mutable.                                 |
| - Variables can refers to the same object. |
| - Examples: objects, arrays and functions  |
----------------------------------------------

### Understanding assignment
Consider:
-------------------
| let a = 10;     |
| let b = a;      |
|                 |
| b = 20;         |
| console.log(a); |
| console.log(b); |
-------------------
Output
------
| 10 |
| 20 |
------
Changing b doesn't change a.

Now consider:
--------------------------------
| let firstUser = {            |
|   name: "Alex"               |
| };                           |
|                              |
| let secondUser = firstUser;  |
|                              | 
| secondUser.name = "Savi";    |
|                              |
| console.log(firstUser.name); |
--------------------------------
Output:
--------
| Savi |
--------
Why?
Because both variables refers to the same object.

> [!REMEMBER]
> The behavior:
> - Primitive assignment copies the value.
> - Object assignment copies the reference of the object.

> The memory reference example
--------------------------------------------------------
| let user1 = {                                        |
|   name: "Joe",                                       |
|   age: 30                                            |
| };                                                   |
| let user2 = user1;                                   |
| user2.age = 25;                                      |
| console.log(user1.age);                              |
| console.log(user2.age);                              |
|                                                      |
|                                                      |
|       -----------                                    |
|       |         |         -------------------------- |
|       |---------|         |          0x44...       | |
| user2 | 0x44... | ------  |------------------------| |
|       |---------|      |->| {name: "Joe", age: 25} | |
| user1 | 0x44... | ------  -------------------------- |
|       -----------                                    |
--------------------------------------------------------
> 0x44... is a hypothetical representation of an object reference.
 It is used here to visualize how two variables can refer to the same object.
 JavaScript does not expose actual memory addresses like this.
> Both variables hold a reference to the same object.
> When we modify the object through either variable, accessing it through the other variable observes that same modification.


*/
