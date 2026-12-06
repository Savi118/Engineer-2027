/*
-------------
# Functions |
-------------

We've already built several programs using variables, conditions, loops, arrays, and input/output.
Now we'll learn how to package logic into functionsm pass information into them, receive results, understand how JavaScript manages variable access.

This is a foundational topic for React, Next.js, backend development, API designm and AI engineering.
Functions are everywhere in modern software.

## The problem functions solve

Imagine we are building a fitness application.

We need to calculate calories for meals. 
The formula is:
------------------------------------------------------
| Calories = (Food weight / 100) x Calories per 100g |
------------------------------------------------------
We might write this calculation in multiple places:
----------------------------------------------------------
| const calories = (foodWeight / 100) * caloriesPer100g; |
----------------------------------------------------------

Initially, this seems fine.

But imagine our application grows:
- A meal calculator needs the formula.
- A daily nutrition summary needs the formula.
- A weekly report needs the formula.
- A recommendation system needs the formula.

Now the same logic exists in multiple places.

If the formula changes, we must update every occurence. If we forget one, the application may behave inconsistently.

This is a problem of duplicated logic.

Functions allow us to define a piece of logic once and execute it whenever needed.

## What is a function?
A function is a reusable unit of executable code that can be called to perform a particular action.

A function can:
- Accept input.
- Perform operations.
- Produce a result.
- Change external state, if designed to do so.
- Be executed multiple times.

> [!REMEMBER]
> Not every function needs input or a return value.

----------------------------
| function greet() {       |
|   console.log("Hello!"); |
| }                        |
----------------------------
This defines a function named greet.

But defining the function does not execute its body.
To execute it we call it:
------------
| greet(); |
------------
Output:
----------
| Hello! |
----------

> [!IMPORTANT]
> Definition
---------------------------
| function greet() {....} |
---------------------------
> - Creates a function with a name and body.
> Invocation
------------
| greet(); |
------------
> - Calls the function and executes its body.

** A function can be defined once and called many times.
----------------------------
| function greet() {       |
|   console.log("Hello!"); |
| }                        |
|                          |
| greet();                 |
| greet();                 |
| greet();                 |
----------------------------
The body executes three times.

## Why functions matter in engineering

Functions help us achieve:
- Reusability: write logic once and call it multiple times.
- Abstraction: hide implementation details behind a meaningful name.
- Decomposition: split a complex program into smaller pieces.
- Testing: test a small unit of logic independently.
- Maintainability: make changes in one logical place.
- Readability: communicate intent through function names.

> [!REMEMBER]
> However, functions aren't automatically good design.
> A 100-line function that does everything is still difficult to understand.
> The goal is not simply to create functions.
> The goal is to create clear, appropriately sized units of responsibility.

## Understanding Questions
1. What is the difference between defining and calling a function.
- Defining function means building a logic and store it at a place and whenever we need we can use that chunk of logic.Meanwhile, calling a function means we wanted to use that logic and execute it to perform that particular task that chunk of logic defined for. 

2. If a function is defined but never called, what happens to its body?
- It lies there in the code but never be executed. Sometimes we make some function which maybe not called but in future of the application might be needed or if the logic is not needed we remove that chunk of logic during debugging process.

3. Why might repeating the same calculation across five places be an engineering problem?
- Repeating same calculation across five places is not a big engineering problem we can write that code for 5 times but the engineering problem is in a application we wanted to automation like we don't need to write same logic multiple times. So it can be better to write it at one place and whenever we needed we can call that chunk of logic and use it. And it makes our program less complex and more performative.

4. Does every function need to return a value?
- No, Not every function need to return a value. They can just execute a processing or a task without returning a value.

*/
