function getData() {
  return new Promise((res, rej) => {
    res({ id: 1, name: 'John' });
  });
}
function getOrder(id) {
  return new Promise((res, rej) => {
    if (id === 1) {
      res(['Order1', 'Order2']);
    } else {
      rej(new Error('Order not found'));
    }
  });
}

function getPrice(order) {
  return new Promise((res, rej) => {
    if (order == 'Order1') {
      res({ order: order, price: 1200 });
    } else {
      res({ order: order, price: 500 });
    }
  });
}

getData()
  .then((data) => {
    console.log(data);
    return getOrder(data.id);
  })
  .then((order) => {
    console.log(order);
    return getPrice(order[0]);
  })
  .then((data) => console.log(data))
  .catch((err) => {
    console.log(err.message);
  });

function task(name, delay, shouldFail = false){
  return new Promise((res,rej)=>{
    setTimeout(() => {
      if (shouldFail) {
        rej(new Error("Task failed"));
      } else {
        res(`Task ${name} completed`);
      }
    }, delay);
  })
}

// Promise methods
async function runTasks(){
  try {
    const result = await Promise.all([
      task("Task1",3000),
      task("Task2",2000),
      task("Task3",1000)
    ]);
    console.log(result)
  } catch (error) {
    console.log("Error Occurred", error)
  }
}
// runTasks();

// Promise allSettled()
async function runSettledTasks() {
  try {
    const result = await Promise.allSettled([
      task("Task1",3000),
      task("Task2",2000, true), // This will fail
      task("Task3",1000)
    ]);
    console.log("All tasks completed:", result);
    // Promise.allSettled returns an array of objects with status and value/failure for each promise
    // Each object will have either {status: "fulfilled", value: ...} or {status: "rejected", reason: ...}
    // This is useful when you want to know the result of all promises, regardless of whether they succeeded or failed
    // You can then process the results and handle failures appropriately
    // For example, you can log all successful tasks and handle failed tasks separately
    // You can also use this to implement retry logic or fallback mechanisms
  } catch (error) {
    console.log("Error Occured", error)
  }
}
// runSettledTasks();

// Promise race()
async function runRaceTasks() {
  try {
    const result = await Promise.race([
      task("Task1",3000),
      task("Task2",2000),
      task("Task3",1000)
    ]);
    console.log("First task completed:", result);
  } catch (error) {
    console.log("Error Occured", error)
  }
}
runRaceTasks();

// Promise any()
async function runAnyTasks() {
  try {
    const result = await Promise.any([
      task("Task1",3000, true),
      task("Task2",2000, true),
      task("Task3",1000)
    ]);
    console.log("First successful task:", result);
  } catch (error) {
    console.log("Error Occured", error)
    // Promise.any() throws an AggregateError if all promises are rejected
    // The AggregateError contains information about all the rejections
    // This is useful when you want the first successful promise to win, but don't want to fail if all fail
    // For example, you can log all failed tasks and handle them appropriately
    // You can also use this to implement fallback mechanisms or retry logic
    // The AggregateError has a 'errors' property that contains an array of all the rejection reasons
  }
}
// runAnyTasks();
