// error handling...
// try {
//   console.log(a)
// } catch (error) {
//   console.log("A is not defined",error)
// }
// console.log(a)
// let a = 10;
// console.log(a)

// synchronous - single thread
// asynchronous - multiple threads

// console.log("ajksad")
// setTimeout(() => {
//   console.log("HelloB")
// }, 1000);

// console.log("HelloA")

// Promises

// const myPromise = new Promise((reject, resolve) => {
//   const data = false;
//   if (data) {
//     resolve("Data is available");
//   } else {
//     reject("Data is not available");
//   }
// });

// // console.log(myPromise);
// myPromise.then((res) => console.log(res)).catch((err) => console.log(err));

// const data = fetch("https://jsonplaceholder.typicode.com/posts");
// console.log(data);

// fetch("https://jsonplaceholder.typicode.com/posts")
//   .then((res) => res.json())
//   .then((result)=>console.log(result))
//   .catch(() => console.log("Error"));

async function getData() {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts");
    const data = await res.json();
    console.log(data)
  } catch (e) {
    console.log("Error");
  }
}

// console.log(getData());
getData()
