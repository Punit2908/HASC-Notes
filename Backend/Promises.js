// function getData() {
//   return new Promise((res, rej) => {
//     res({ id: 1, name: 'John' });
//   });
// }
// function getOrder(id) {
//   return new Promise((res, rej) => {
//     if (id === 1) {
//       res(['Order1', 'Order2']);
//     } else {
//       rej(new Error('Order not found'));
//     }
//   });
// }

// function getPrice(order) {
//   return new Promise((res, rej) => {
//     if (order == 'Order1') {
//       res({ order: order, price: 1200 });
//     } else {
//       res({ order: order, price: 500 });
//     }
//   });
// }

// getData()
//   .then((data) => {
//     console.log(data);
//     return getOrder(data.id);
//   })
//   .then((order) => {
//     console.log(order);
//     return getPrice(order[0]);
//   })
//   .then((data) => console.log(data))
//   .catch((err) => {
//     console.log(err.message);
//   });

function task(name, delay, success = false) {
  return new Promise((res, rej) => {
    setTimeout(() => {
      if (success) {
        rej(new Error('Task Failed'));
      } else {
        res(name + ' completed');
      }
    }, delay);
  });
}

//Promise all() methods

async function getTasks() {
  try {
    const data = await Promise.all([
      task('Task 1', 3000),
      task('Task 2', 2000),
      task('Task 3', 1000),
    ]);
    console.log(data);
  } catch (error) {
    console.log('Error occurred:', error.message);
  }
}
// getTasks();

// Promise allSettled() method

async function getTasksAllSettled() {
  const data = Promise.allSettled([
    task('Task 1', 3000),
    task('Task 2', 2000, true),
    task('Task 3', 1000),
  ]);
  console.log(data);
}
// getTasksAllSettled();

// Promise race() method

async function getTasksRace() {
  try {
    const data = await Promise.race([
      task('Task 1', 3000),
      task('Task 2', 2000),
      task('Task 3', 1000),
    ]);
    console.log(data);
  } catch (error) {
    console.log('Error occurred:', error.message);
  }
}
// getTasksRace();

// Promise any() method

async function getTasksAny() {
  try {
    const data = await Promise.any([
      task('Task 1', 3000),
      task('Task 2', 2000),
      task('Task 3', 1000),
    ]);
    console.log(data);
  } catch (error) {
    console.log('Error occurred:', error.message);
  }
}
getTasksAny();

