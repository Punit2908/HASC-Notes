import fs from "fs";
import http from "http";
import url from "url";
import express from "express"
const app = express()
// console.log("A")
// fs.writeFile("log.txt","Hello I am new Batman", (err)=>{
//   if(err){
//     console.log(err)
//   }
//   console.log("Old Batman")
// });

// console.log("B")

// fs.appendFile("log.txt", "\nI am teaching Backend", (err)=>{
//   if(err){
//     console.log(err)
//   }
//   console.log("Old Batman")
// })

// fs.readFile("log.txt", "utf8", (data,err)=>{
//   if(err){
//     console.log(err)
//   }
//   console.log(data)
// })

// console.log(process)
const handler = () =>{
  const log = `${new Date().toLocaleString()} ${req.url}\n`;
  if (req.url === "/favicon.ico") {
    res.end();
    return;
  }
  fs.appendFile("log.txt", log, (err) => {
    console.log("Log Created");
  });
  const myUrl = url.parse(req.url, true);
  console.log(myUrl);
  // if(req.url === "/"){
  //   res.end("Home Page")
  // }else if(req.url === "/about"){
  //   res.end("About Page")
  // }else{
  //   res.end("Error Page")
  // }
  // console.log(req.url)
  let id = myUrl.query.id;
  // console.log();
  switch (req.url) {
    case "/":
      res.end("Home Page");
      break;
    case `/about?id=${id}`:
      res.end(`<h1>${id}</h1>`);
      break;
    // case `user`
    default:
      res.end("Error Page");
  }
}
const server = http.createServer((req, res) => {
  // app
});

server.listen(3000, () => {
  console.log("Serevr has started");
});

// const myUrl = new URL("https://www.google.com")
// console.log(URL.parse(myUrl))
