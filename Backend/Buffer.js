// import {EventEmitter} from "events"
// import e from "express";
// const test = new EventEmitter();
// const app = e()
// test.once("login",()=>{
//   console.log("User logged in");
// })
// test.on("click",()=>{
//   console.log("Hello I am click event")
// })
// test.on("login",()=>{
//   console.log("Syncronizing data")
// })
// test.on("login",(name,id)=>{
//   console.log("Syncronizing completed",name,id)
// })

// app.get("/",(req,res)=>{
//   test.emit("login")
//   // test.off("login")
//   test.emit("login","Batman","1")
//   res.send("Hello")
// })
// test.emit("click")
// // test.removeAllListeners("login")
// app.listen(3000,()=>{
//   console.log("Server started")
// })

const str = 'hello';
const buf = Buffer.from(str);
console.log(buf);
console.log(buf.toString());
// Buffers are mutable
const buf2 = Buffer.alloc(10);
buf2[2] = 10;
buf2[4] = 20;
// console.log(buf2);
// const buf3 = Buffer.allocUnsafe(10);
// console.log(buf3.toString())
