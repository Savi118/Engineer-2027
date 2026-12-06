/*
-----------------------------------------------
# Functions & Scope Implementation Assessment |
-----------------------------------------------
*/

// Section A: Output prediction
// Q1
{
  function greet() {
    console.log("Hello");
  }

  greet();
  greet();
}

/*
Answer here :
Hello
Hello
*/

// Q2
{
  function add(a, b) {
    return a + b;
  }

  console.log(add(5, 10));
}

/*
Answer here :
15
*/

// Q3
{
  function test() {
    console.log("A");
    return 5;
    console.log("B");
  }

  console.log(test());
}

/*
Answer here :
A
5
*/

// Q4
// Identify which output occurs and whether an error is thrown.
{
  function calculate(number) {
    const result = number * 2;
    return result;
  }

  const answer = calculate(10);

  console.log(answer);
  console.log(result);
}

/*
Answer here :
20
ReferenceError : result is not defined.

console.log(answer) occurs while console.log(result) throws a ReferenceError.
*/

// Q5
{
  const value = 10;

  function test() {
    const value = 20;
    console.log(value);
  }

  test();
  console.log(value);
}

/*
Answer here :
20
10
*/

// Q6
{
  const add = (a, b) => a + b;

  console.log(add(3, 7));
}

/*
Answer here :
10
*/

// Q7
// Explain why this result differs from Q6.
{
  const multiply = (a, b) => {
    a * b;
  };

  console.log(multiply(3, 7));
}

/*
Answer here :
undefined 

It because the explicit return not added inside the function body while in Q6 it uses implicit return.
*/

// Q8
// Explain how inner() can access x.
{
  function outer() {
    const x = 10;

    function inner() {
      console.log(x);
    }

    inner();
  }

  outer();
}

/*
Answer here :
10

inner() can access x because it is defined in its outer scope which is called lexical scope. 
*/

// Debugging challenge
// Study the code

{
  function calculateAverage(total, days) {
    console.log(total / days);
  }

  const totalSteps = 50000;
  const days = 5;

  const average = calculateAverage(totalSteps, days);

  console.log("Average:", average);
}

/* Answer
 1. What does the function display?
 2. What is stored in average?
 3. What is the actual design mistake?
 4. What change would you make conceptually to fix it?
*/

/*
Answer here :
1. Output:
10000
Average: undefined

2. undefined 

3. Actual design mistake is not mentioning explicit return statement in the function ending.

4. I remove console.log(total / days); and add return total / days; which make program better.
*/
