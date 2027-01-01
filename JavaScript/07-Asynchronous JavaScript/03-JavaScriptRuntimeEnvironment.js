/*
----------------------------------
# JavaScript Runtime Environment |
----------------------------------

Now we're going to connect the call stack we just learned to asynchronous execution.

## The JavaScript engine is not the entire runtime
This is an important distinction.

A JavaScript engine is responsible for executing JavaScript code.
> [!EXAMPLE]
> V8 - Chrome and Node.js.
> SpiderMonkey - Firefox.
> JavaScriptCore - Safari.

But JavaScript applications need more than an engine.

They also need facilities for:
- Timers.
- Network requests.
- File system operations.
- Event handling.
- Scheduling asynchronous callbacks.

These facilities are supplied by the host runtime environment.

> [!EXAMPLE]
-------------------------------------------
| Browser Runtime    | Node.js Runtime    |
|--------------------|--------------------|
| JavaScript engine  | V8 engine          |
| DOM APIs           | Node.js APIs       |
| Fetch APIs         | File system        |
| Timers             | Networking         |
| Browser event loop | Event loop (libuv) |
-------------------------------------------

## How asynchronous execution works
Consider:
-------------------------------------
| console.log("Start");             |
|                                   |
| setTimeout(() => {                |
|   console.log("Timer completed"); |
| }, 1000);                         |
|                                   |
| console.log("End");               |
-------------------------------------
Conceptually, the process is:
1. JavaScript executes console.log("Start").
2. JavaScript calls setTimeout().
3. The runtime registers the timer.
4. JavaScript continues executing.
5. JavaScript prints "End".
6. When the timer expires, its callback becomes eligible for scheduling.
7. The event loop coordinates when the callback can execute.
8. JavaScript executes the callback when the call stack is available.

> [!IMPORTANT]
> The timer doesn't sit on the JavaScript call stack for one second.

## The event loop
The event loop coordinates the execution of synchronous JavaScript and eligible asynchronous callbacks.

It works with queues and runtime scheduling mechanisms.

We'll investigate the exaxt relationship between:
- Call stack.
- Task queue (often called the macrotask queue).
- Microtask queue
- Event loop

These become particularly important when we introduce promises.

*/

// Exercise
// Consider:
{
  console.log("A");

  setTimeout(() => {
    console.log("B");
  }, 0);

  console.log("C");

  setTimeout(() => {
    console.log("D");
  }, 0);

  console.log("E");
}

/*
We already predicted the output earlier.

Now explain the internal execution:
1. Which component executes console.log("A")?
- he JavaScript engine executes console.log("A") while the relevant execution context is active on the call stack. 

2. Which component registers the timer?
- The runtime provides and manages the timer.

3. Where does the callback wait after its timer expires?
- After a timer expires, its callback becomes eligible to be queued as a task. It waits for the event loop to coordinate its execution when the call stack is available.

4. Why can't the callback interrupt the currently executing synchronous JavaScript?
- A callback cannot interrupt currently executing synchronous JavaScript because the main JavaScript thread executes one task at a time. The callback can execute only when the current execution finishes and the event loop schedules it.

5. What role does the event loop play?
- The event loop coordinates when eligible asynchronous callbacks can be executed, based on the state of the call stack and the scheduling rules of the runtime.
*/
