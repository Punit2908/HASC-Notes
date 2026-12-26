import fs from 'fs';
import path from 'path';

// const data = fs.readFileSync("/home/Batman/Desktop/HASC-Notes/Backend/Buffers and Streams.md","utf8")
// console.log(data)
// async function readData() {
//   const data = await fs.readFile(
//     '/home/Batman/Desktop/HASC-Notes/Backend/Buffers and Streams.md',
//     'utf8'
//   );
//   console.log(data);
// }
// readData().catch(console.error);
// fs.readFile("/home/Batman/Desktop/HASC-Notes/Backend/Buffers and Streams.md","utf8",(data,err)=>{
//   if(err){
//     console.log(err)
//   }
//   console.log(data)
// })

// fs.writeFile('log.txt', 'Hello worlds', (err) => {
//   if (err) {
//     console.log(err);
//   }
//   console.log('File written successfully');
// });
// fs.appendFile('log.txt', '/nHello worlds', (err) => {
//   if (err) {
//     console.log(err);
//   }
//   console.log('File appended successfully');
// });
//Copy file
// fs.copyFile("log.txt","newLog.txt",(err)=>{
//   console.log(err)
// })

// fs.unlink("newLog.txt",(err)=>{
//   console.log(err)
// })

// fs.mkdir('Test/index.js', { nesting: true, recursive: true }, (err) => {
//   console.log(err);
// });
