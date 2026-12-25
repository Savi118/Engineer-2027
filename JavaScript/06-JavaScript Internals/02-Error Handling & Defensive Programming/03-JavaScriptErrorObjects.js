/*
----------------------------
# JavaScript Error Objects |
----------------------------

We'll look at what JavaScript actually creates when an exception is thrown.

Consider:
-----------------------------
| const user = null;        |
|                           |
| try {                     |
|   console.log(user.name); |
| } catch (error) {         |
|   console.log(error);     |
| }                         |
-----------------------------
The catch block receives an error object.

A typical JavaScript error object contains:
- name: the error type
- message: a description of what went wrong.
- stack: information about the call stack where the error originated.

> [!EXAMPLE]
---------------------------------
| try {                         |
|   const user = null           |
|   console.log(user.name);     |
| } catch (error) {             |
|   console.log(error.name);    |
|   console.log(error.message); |
|   console.log(error.stack);   |
| }                             |
---------------------------------
> Possible Output:
---------------------------------------------------
| TypeError                                       |
| Cannot read properties of null (reading 'name') |
| TypeError: Cannot read properties ...           |
|   at ...                                        |
---------------------------------------------------
> The exact message and stack formatting depend on the JavaScript engine and execution environment.

*/

// Exercise
// Without executing the code predict:
{
  try {
    const numbers = [10, 20];
    console.log(numbers[5].toFixed(2));
  } catch (error) {
    console.log(error.name);
    console.log(typeof error.message);
  }
}
/* 
1. What is error.name?
- TypeError

2. What does typeof error.message return?
- string

3. Why does the catch block execute?
- Because it numbers length is 2 , so numbers[5] is undefined and toFixed cannot be run on undefined data type.

4. Does error.stack contain the original source code or information about where the error occurred?
- Yes, error.stack contain where the error occurred with the name and message.

*/
