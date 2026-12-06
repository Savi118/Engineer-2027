/*
---------------------------
# Control Flow Assessment |
---------------------------
*/

// Predict the output:

// A
{
  const age = 17;

  if (age >= 18) {
    console.log("Adult");
  } else {
    console.log("Minor");
  }
}

/*
> Answer here :-
Minor
*/

// B
{
  const steps = 12000;

  if (steps >= 5000) {
    console.log("Moderate");
  } else if (steps >= 10000) {
    console.log("Goal Achieved");
  }
}

/*
> Answer here :-
Moderate
*/

// C
{
  const value = 0;

  if (value) {
    console.log("A");
  } else {
    console.log("B");
  }
}

/*
> Answer here :-
B
*/

// D
{
  const choice = "2";

  switch (choice) {
    case 2:
      console.log("Two");
      break;
    case "2":
      console.log("String two");
      break;
    default:
      console.log("Unknown");
  }
}

/*
> Answer here :-
String two
*/

// E
{
  const score = 80;
  const result =
    score >= 90 ? "Excellent" : score >= 75 ? "Goood" : "Needs improvement";
  console.log(result);
}

/*
> Answer here :-
Good
*/