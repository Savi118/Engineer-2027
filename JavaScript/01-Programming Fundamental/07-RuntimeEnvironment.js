/*
----------------------------------
# JavaScript Runtime Environment |
----------------------------------

## What is a runtime environment?
A runtime environment is the environment in which JavaScript executes.
It includes the JavaScript Engine and additional capabilities provided by the surronding platform.

> [!EXAMPLE]
> Browser Runtime
------------------------------------------------
| JavaScript engine | Executes JavaScript code |
|-------------------|--------------------------| 
| Browser APIs      | DOM, Fetch, Storage,     |
|                   | browser events, timers   |
------------------------------------------------
> Node.js
----------------------------------------------------
| V8 Engine      | Executes JavaScript code        |
|----------------|---------------------------------|
| Node.js APIs   | File System , networking        |
| and facilities | process, and other capabilities |
----------------------------------------------------
> A runtime provides the surrounding environment and APIs that make JavaScript useful for different tasks.

## Browser vs Node.js
---------------------------------------------------------------------------
| Feature              | Browser                 | Node.js                |
|----------------------|-------------------------|------------------------|
| JavaScript Execution | Yes                     | Yes                    |
| DOM APIs             | Yes                     | Not built in           |
| File System APIs     | Restricted browser APIs | Yes                    |
| Server Development   | Not its primary purpose | Yes                    |
| Browser events       | Yes                     | No browser DOM events  |
| Fetch APIs           | Yes                     | Yes, in modern Node.js |
---------------------------------------------------------------------------

> [!EXAMPLE]
> This JavaScript works in both environments:
-------------------------
| console.log("Hello"); |
-------------------------
> But this is browser specific:
---------------------------------
| document.querySelector("h1"); |
---------------------------------
- It works in browser because the browser provides the DOM API.
- It doesn't work in a normal Node.js environment because Node.js doesn't provide the browser's DOM.

*/
