/*
-------------------
| Bonus Challenge |
-------------------

Can we generate this pattern using nested loops?
*
* *
* * *
* * * *
* * * * *
Think about what determines the number of rows and what determines the number of symbols in each row.

*/

console.log("Star pattern");
for (let i = 1; i <= 5; i++) {
  let pattern = "";
  for (let j = 1; j <= i; j++) {
    pattern += "* ";
  }
  console.log(pattern);
}

// Reverse pattern
// * * * * *
// * * * *
// * * *
// * *
// *
console.log("Reverse star pattern");
for (let i = 5; i >= 1; i--) {
  let pattern = "";
  for (let j = 1; j <= i; j++) {
    pattern += "* ";
  }
  console.log(pattern);
}
