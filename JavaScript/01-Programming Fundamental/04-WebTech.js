/*
-----------------------------
# HTML vs CSS vs JavaScript |
-----------------------------

> [!IMPORTANT] 
> There are three technologies work together in web development.
-----------------------------------
|  Technology  |  Responsibility  |
|--------------|------------------|
| HTML         | Structure        |
| CSS          | Presentation     |
| JavaScript   | Behavior & Logic |
-----------------------------------

> [!EXAMPLE]
> Consider a button : 
- HTML  
-------------------------------------------
| <button id="add-food">Add Food</button> |
-------------------------------------------
- CSS
------------------------------
| button {                   |
|   background-color: green; |
|   color: white;            |
|   padding: 12px;           |
| }                          |
------------------------------
- JavaScript 
-------------------------------
| function addFood() {        |
|   console.log("Food Added") |
| }                           |
-------------------------------
*/

function addFood() {
  console.log("Food Added");
}

// ** The JavaScript function defined behavior, but the button hasn't been connected to it yet.
// ** We can connect it using

const button = document.getElementById("add-food");

button.addEventListener("click", addFood());

// When user clicks the button, the browser dispatches a click event, and the registered function executes.

/*

## Important Terminology
- DOM : Document Object Model
- Event : An occurrence such as a click or keyboard input.
- Event Listener : A callback function registered on an event target to execute when a specified event occurs.
- Function : A reusable block of instructions.

*/
