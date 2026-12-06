/*
-----------------------------------------------------
# Operators & Expressions Implementation Assessment |
-----------------------------------------------------
*/

// Predict the output of each snippet before running it.
// A
{
  let x = 10;
  x += 5;
  x *= 2;
  x -= 4;

  console.log(x);
}

/*
> Answer here :-
26
*/

// B
{
  console.log(10 + "5" - 2);
}

/*
> Answer here :-
103
*/

// C
{
  console.log(5 === "5");
  console.log(5 == "5");
}

/*
> Answer here :-
false
true
*/

// D
{
  console.log(0 || 10);
  console.log(5 && 20);
  console.log("" && "Hello");
  console.log("JavaScript" || "Python");
}

/*
> Answer here :-
10
20
""
JavaScript
*/

// E
{
  let x = 5;

  console.log(x++);
  console.log(++x);
  console.log(x);
}

/*
> Answer here :-
5
7
7
*/

// F
{
  console.log(5 + 2 * 10 - 3);
  console.log((5 + 2) * 10 - 3);
}

/*
> Answer here :-
22
67
*/