/*
-------------------------------------------
# Type Conversion and Coercion Assessment |
-------------------------------------------
*/

// A
// Predict the Output

// 1
{
  console.log(Number("250"));
  console.log(Number("250kg"));
}
/*
> Answer here :-
250
NaN
*/

// 2
{
  console.log(Number(""));
  console.log(Number(null));
  console.log(Number(undefined));
}
/*
> Answer here :-
0
0
NaN
*/

// 3
{
  console.log(parseInt("25.75"));
  console.log(parseFloat("25.75kg"));
}
/*
> Answer here :-
25
25.75
*/

// 4
{
  console.log(Boolean("0"));
  console.log(Boolean(0));
  console.log(Boolean([]));
  console.log(Boolean({}));
}
/*
> Answer here :-
true
false
true
true
*/

// 5
{
  console.log("10" + 5);
  console.log("10" - 5);
  console.log(true + 5);
}
/*
> Answer here :-
"105"
5
6
*/

// 6
{
  console.log(10 == "10");
  console.log(10 === "10");
  console.log(null == undefined);
  console.log(null === undefined);
}
/*
> Answer here :-
true
false
true
false
*/

// 7
{
  console.log(Number.isNaN("hello"));
  console.log(Number.isNaN(Number("hello")));
  console.log(Number.isFinite(Infinity));
  console.log(Number.isFinite("100"));
}
/*
> Answer here :-
false
true
false
false
*/

// B
// Debugging challenge
// A developer writes:
{
  const rawSteps = "hello";
  const steps = Number(rawSteps);

  if (steps) {
    console.log("Valid steps");
  } else {
    console.log("Invalid steps");
  }
}
/* 
Questions:

1. Why does this print "Invalid steps"?
- if(steps) checks for truthiness of steps and the Number(rawSteps) is NaN so the truthiness of steps will be false because NaN is falsy.Therefore, the if block doesn't execute.

2. Is checking if(steps) a reliable way to validate a number?
- No it is not a reliable way.

3. What happens if rawSteps is "0"?
- The code program still prints "Invalid steps" because if(steps) convert value into boolean and 0 is falsy.

4. Which method would be better first check for a numeric validity?
- For numeric validation check Number.isNaN() is better method so the string can be checked after converting to a number that it is NaN or not and after that if Number.isNaN() returns true then Number.isFinite() to check number is finite or not. 

5. What additional would we apply to a step count?
- 
----------------------------------------------------
| if (Number.isSafeInteger(steps) && steps >= 0) { |
|   console.log("Valid steps");                    |
| } else {                                         |
|   console.log("Invalid steps");                  |
| }                                                |
----------------------------------------------------
*/
