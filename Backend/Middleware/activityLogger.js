import fs from "fs"
const activityLogger = (req,res,next) =>{
  const ip = req.ip;
  const method = req.method;
  const date = new Date().toISOString();
  const url = req.url;
  const log = `User IP: ${ip}\nUser Method: ${method}\nUser Date: ${date}\nUser URL: ${url}\n`;
  fs.appendFile("Activity Ledger.txt",log, (err)=>{
    if(err) throw err;
    console.log("Log updated");
  })
  next();
}

export default activityLogger;