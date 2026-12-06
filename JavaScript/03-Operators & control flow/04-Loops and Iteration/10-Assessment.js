/*
----------------------------------
# Loops and Iteration Assessment |
----------------------------------
*/

// ## Predict the output

// A - while loop
{
  let i = 1;

  while (i <= 4) {
    console.log(i);
    i++;
  }
}

/*
> Answer here :-
1
2
3
4
*/

// B - Do-while
{
  let i = 10;

  do {
    console.log(i);
    i++;
  } while (i < 10);
}

/*
> Answer here :-
10
*/

// C - For loop
{
  for (let i = 2; i <= 10; i += 2) {
    console.log(i);
  }
}

/*
> Answer here :-
2
4
6
8
10
*/

// D - Break
{
  for (let i = 1; i <= 6; i++) {
    if (i === 4) {
      break;
    }

    console.log(i);
  }
}

/*
> Answer here :-
1
2
3
*/

// E - Continue
{
  for (let i = 1; i <= 5; i++) {
    if (i % 2 === 0) {
      continue;
    }

    console.log(i);
  }
}

/*
> Answer here :-
1
3
5
*/

// F - Nested loops
// Predict the output and count the total no of inner loop execution as well.
{
  for (let i = 1; i <= 3; i++) {
    for (let j = 1; j <= 2; j++) {
      console.log(i, j);
    }
  }
}

/*
> Answer here :-
1 1
1 2
2 1
2 2
3 1
3 2

6 times inner loop will execute.
*/

// G- Tricky loop
{
  let i = 1;

  while (i < 10) {
    i *= 2;
    console.log(i);
  }
}

/*
> Answer here :-
2
4
8
16
*/
