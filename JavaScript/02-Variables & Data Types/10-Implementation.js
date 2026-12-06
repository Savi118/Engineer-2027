/*
----------------------------------------------------
# Variables & Data Types Implementation Assessment |
----------------------------------------------------


Build a small fitness management application's user profile program.

Your program must:
1. Store a user's name, age, weight and daily steps.
2. Store whether the user has a premium membership.
3. Store a collection of previous weight records.
4. Store an optional selected exercise.
5. Display the information in the terminal.
6. Change the user's current weight and display the updated value.
Constraints:
- Use const and let appropriately.
- Use at least one object and one array.
- Use meaningful variable names.
- Implement everything independently.
- Don't use AI-generated code.
*/

const user = {
  name: "Savi",
  age: 22,
  weight: 90.5,
  dailySteps: 10000,
  isPremium: true,
  records: [
    { date: "20-11-2022", weight: 100.5 },
    { date: "21-11-2022", weight: 99.5 },
    { date: "22-11-2022", weight: 99.3 },
    { date: "23-11-2022", weight: 99.2 },
    { date: "24-11-2022", weight: 99 },
    { date: "25-11-2022", weight: 98.9 },
    { date: "26-11-2022", weight: 98.5 },
    { date: "27-11-2022", weight: 98.4 },
  ],

  currentExercise: null,
};

const exercise = ["Bench Press", "Lat Pull Down", "Overhead Dumbbell Press"];

user.weight = 93.5;
user.currentExercise = exercise[0];

console.log(`Name: ${user.name}`);
console.log(`Age: ${user.age}`);
console.log(`Weight: ${user.weight}`);
console.log(`Daily Steps: ${user.dailySteps}`);
console.log(`Is Premium Member? : ${user.isPremium}`);
console.log(`Current Exercise : ${user.currentExercise}`);
console.table(user.records);
