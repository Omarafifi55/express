1- The Event Loop processes the completion and schedules the associated callback for execution
-----------------------------------------
2-
libuv is a cross-platform C library used by Node.js.//libuv provides the Event Loop, Thread Pool, and asynchronous I/O capabilities that allow Node.js to handle non-blocking operations efficiently
-------------------------------------
3-
Node.js handles asynchronous operations using the Event Loop and libuv. It delegates certain operations to the operating system or Thread Pool, allowing the main thread to continue executing other code without waiting
-------------------------------------
4-Call Stack: Executes synchronous JavaScript functions using LIFO.

Event Queue: Holds callbacks that are ready to be executed.

Event Loop: Coordinates the execution of callbacks by checking the call stack and processing the appropriate queues and phases.

---------------------------------

5-The Thread Pool is a group of background threads managed by libuv to execute certain time-consuming operations without blocking the main thread./Using the UV_THREADPOOL_SIZE environment variable

---------------------------------------------

6-Node.js handles blocking operations synchronously, meaning the main thread waits until the operation completes
