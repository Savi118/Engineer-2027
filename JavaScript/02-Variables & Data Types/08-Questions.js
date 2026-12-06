/*
------------
# Question |
------------ 

> Answer these question in own words.

1. What is the difference between a value and a variable?
- A value is a piece of data. A variable is a named binding that allows us to access a value in our program.

2. Why are "100" and 100 different?
- "100" is a string because its between double quotes, while 100 is a numerical value. Their types are different, so they behave differently in operations.

3. What is the difference between null and undefined?
- When we declare a variable but doesn't assign any value to them it type will be undefined.However, null is a primitive value that represents an intentional absence of a value.
Also, undefined doesn't only occur when we declare a variable without assigning a value. It can also appear when:
- Accessing a missing object property.
- A function doesn't explicitly returns a value.
- A function parameter isn't provided.

4. What does it mean when we say primitive values are immutable?
- It means we cannot mutate the primitive values like:
--------------------------
| let username = "Savi"; |
| username[0] = "R";     |
| console.log(username); |
--------------------------
We can redeclare the variable assign another value to bind but we cannot mutate the current value.

5. Why does modifying an object through one variable sometimes affect another variable?
- It's affect another variable because both variables hold references to the same object. When we modify that object through one variable, accessing it through the other variable shows the same modification because both refer to the same object.

6. What is the difference between reassignment and mutation?
- Reassignment means binding a new value to the variable.
Mutation means we are trying to change the value by modifying its contents or properties of an existing mutable object.

7. Why can we modify an object declared with const but cannot assign a completely different object to that variable?
- const prevents reassignment of the variable binding. However, if the binding refers to an object, we can still modify that object's properties because const does not make the object immutable.

*/
