/*
---------------------
# String Conversion |
---------------------

## String()
--------------------------------------------
| const age = 22;                          |
| const result = String(age);              |
| console.log(result);         // "22"     |
| console.log(typeof result);  // "string" |
--------------------------------------------

----------------------------------
| Original value | String(value) |
|----------------|---------------|
| 100            | "100"         |
| 10.5           | "10.5"        |
| true           | "true"        |
| false          | "false"       |
| null           | "null"        |
| undefined      | "undefined"   |
| NaN            | "NaN"         |
----------------------------------

> [!EXAMPLES]
---------------------------------------------------
| const steps = 10000;                            |
| const message = "Your steps: " + String(steps); |
| console.log(message);                           |
---------------------------------------------------
> Output:
---------------------
| Your steps: 10000 |
---------------------

## Template literals
We already use template literals:
----------------------------------------------------------------
| const name = "Savi";                                         |
| const steps = 10000;                                         |
| const message = `Hello ${name}, you walked ${steps} steps.`; |
| console.log(message);                                        |
----------------------------------------------------------------

Template literals convert interpolated values into strings for display.
This is generally cleaner than repeatedly using + for string concatenation.

> [!NOTES]
> Template literals perform string conversion for interpolated values.
> They don't automatically make values suitable for every kind of application logic.
------------------------------------------
| const value = null;                    |
| const message = `Value: ${value}`;     |
| console.log(message); // "Value: null" |
------------------------------------------

## Object and array conversion 
Some values have surprising string representations.
----------------------------------------
| console.log(String([10, 20, 30]));   |
| // "10,20,30"                        |
|                                      |
| console.log(String([]));             |
| // ""                                |
|                                      |
| console.log(String({name: "Alex"})); |
| // "[object Object]"                 |
----------------------------------------

> [!CHECKS]
> Don't worry about the internal conversion rules yet.
> We'll revisit object conversion in JavaScript's object model and primitive conversion.

*/
