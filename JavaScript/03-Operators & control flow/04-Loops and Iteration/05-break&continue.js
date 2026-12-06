/*
----------------------
# break and continue |
----------------------

These keywords allow you to change the normal execution of a loop.

## The break statement
break immediately terminates the nearest enclosing loop.

-----------------------------------
| for (let i = 1; i <= 10; i++) { |
|   if (i === 5) {                |
|       break;                    |
|   }                             |
|    console.log(i);              |
| }                               |
-----------------------------------
Output:
-----
| 1 |
| 2 |
| 3 |
| 4 |
-----
When i becomes 5, the condition is true, so break executes.
JavaScript exits the loop immediately. It doesn't continue with i = 6.

** Execution flow
-------------------------------------
| ------------------                |
| | Loop iteration |                |
| ------------------                |
|         ↓                         |
|    ------------                   |
|    | i === 5? |                   |
|    ------------                   |
|    ↓          ↓                   |
|   True       False                |
|    ↓             ↓                |
| -------------  ------------------ |
| | break →   |  | Execute        | |
| | exit loop |  | remaining body | |
| -------------  ------------------ |
-------------------------------------

## A practical use of break
Imagine searching for a particular step count in a list.
---------------------------------------------------
| const steps = [5000, 7000, 10000, 8500, 12000]; |
|                                                 |
| for (let i = 0; i < steps.length; i++) {        |
|   if (steps[i] >= 10000) {                      |
|     console.log("Goal achieved on record:", i); |
|     break;                                      |
|   }                                             |
| }                                               |
---------------------------------------------------
Output:
------------------------------
| Goal achieved on record: 2 |
------------------------------
Once the first matching record is found, further searching isn't necessary.
This is one reason break is useful.

> [!IMPORTANT]
> break terminates the nearest enclosing loop, not necessarily every surrounding loop.

## The continue statement
continue skips the remaining statements in the current iteration and proceeds to the next iteration.
----------------------------------
| for (let i = 1; i <= 5; i++) { |
|   if (i === 3) {               |
|     continue;                  |
|   }                            |
|   console.log(i);              |
| }                              |
----------------------------------
Output:
-----
| 1 |
| 2 |
| 4 |
| 5 |
-----
When i becomes 3, JavaScript skips the console.log() statement and starts the next iteration.

Compare break and continue
------------------------------------------------------
| Keyword  | Behavior                                |
|----------|-----------------------------------------|
| break    | Terminates the nearest enclosing loop   |
| continue | Skips the rest of the current iteration |
------------------------------------------------------

## Practical example - skip invalid records
-------------------------------------------------
| const steps = [5000, -200, 8000, 12000, -50]; |
|                                               |
| for (let i = 0; i < steps.length; i++) {      |
|   if (steps[i] < 0) {                         |
|     continue;                                 |
|   }                                           |
|   console.log(steps[i]);                      |
| }                                             |
-------------------------------------------------
Output:
---------
| 5000  |
| 8000  |
| 12000 |
---------
Invalid negative records are skipped.

## Important: continue behaves differently in a for loop and a while loop
Look at this:
----------------------------------
| for (let i = 1; i <= 5; i++) { |
|   if (i === 3) {               |
|     continue;                  |                  
|   }                            |
|   console.log(i);              |
| }                              |
----------------------------------
When continue executes, the for loop proceeds to its update expression (i++), then checks the condition again.

But consider:
---------------------
| let i = 0;        |
|                   |
| while (i < 5) {   |
|   i++;            |
|                   |
|   if (i === 3) {  |
|     continue;     |
|   }               |
|                   |
|   console.log(i); |
| }                 |
---------------------
Here, the increment happens before continue, so the loop still makes progress.

A dangeroud mistake is:
--------------------
| let i = 0;       |
|                  |
| while (i < 5) {  |
|   if (i === 3) { |
|     continue;    |
|   }              |
|   i++;           |
| }                |
--------------------
Once i reaches 3, the update is skipped forever. The loop becomes infinite.

> [!ENGINEERING]
> Always understand which statements are skipped when using continue, especially in while loops.

*/
