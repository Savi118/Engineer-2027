/*
--------------------------------------------
# Arrays Mutation, References, and Copying |
--------------------------------------------

## A variable holding an array
Consider:
-------------------------------------
| const steps = [1000, 2000, 3000]; |
-------------------------------------
When we create an array, JavaScript creates an array object.

The variable steps holds a reference to that object.

A simplified mental model:
----------------------------------
|     ---------------------      |
|     |  Variable: steps  |      |
|     | Holds a reference |      |
|     ---------------------      |
|               ↓                |
| ------------------------------ |
| |        Array Object        | |
| | -------- -------- -------- | |
| | | 1000 | | 2000 | | 3000 | | |
| | -------- -------- -------- | |
| ------------------------------ |
----------------------------------
This helps explain an important behavior.

## Assigning an array to another variable
-------------------------------
| const first = [10, 20, 30]; |
| const second = first;       |
|                             |
| second.push(40);            |
|                             |
| console.log(first);         |
| console.log(second);        |
-------------------------------
Predict the output before reading further.

Both variables refer to the same array object.
So the output is:
--------------------
| [10, 20, 30, 40] |
| [10, 20, 30, 40] |
--------------------
The assignment did not create a new array.

It copied the reference.
This is called reference sharing.

## Changing the arrays vs changing a binding
These are different operations:
--------------------------------------------------
| const first = [10, 20, 30];                    |
|                                                |
| first.push(40);  // Mutates the array          |
| // first = [50, 60];  // Reassigns the binding | 
--------------------------------------------------
The first operation changes the object.
The second attempts to change which object the variable refers to.

const allows the first but prevents the second.

## Creating a shallow copy
Now consider:
-------------------------------
| const first = [10, 20, 30]; |
| const second = [...first];  |
|                             |
| second.push(40);            |
|                             |
| console.log(first);         |
| console.log(second);        |
-------------------------------

Output:
--------------------
| [10, 20, 30]     | 
| [10, 20, 30, 40] | 
--------------------
The spread syntax creates a new array containing the elements from the original array.

We can also use:
---------------------------------
| const second = first.slice(); |
---------------------------------
For a simple array of primitive values, these create independent arrays.

> [!IMPORTANT]
> However, they are shallow copies.
> If the array contains objects, those nested objects are still shared.
> (...) is known as spread syntax.

*/

// Exercise
// Predict the output and explain why.
// Then answer :
// - If b = a shares the same array, why doesn't c = [...a] shares the same array?
// Explain it in your words.

{
  const a = [1, 2, 3];
  const b = a;
  const c = [...a];

  b[0] = 100;
  c[1] = 200;

  console.log(a);
  console.log(b);
  console.log(c);
}

/*
Answer here :
[100, 2, 3]
[100, 2, 3]
[1, 200, 3]

a and b returns the same value because a and b store the reference of the same array object meanwhile c stores a shallow copy of the array not the same reference.
That's why b = a shares the same array and c = [...a] store different array
*/
