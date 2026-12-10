import express from "express";
const app = express();

app.use(express.json());

//GET /students?city=Kaithal&minAge=18&page=1&limit=5
let students = [
  {
    id: 1,
    name: "Batman",
    city: "Kaithal",
    age: 23,
  },
  {
    id: 2,
    name: "Superman",
    city: "Kaithal",
    age: 22,
  },
  {
    id: 3,
    name: "Tamanna",
    city: "Unknown",
    age: 98,
  },
];
let nextId = 4;

app.get("/students", (req, res) => {
  const { city, minAge, page, limit } = req.query;
  let limitData = Number(limit);
  let pageNo = Number(page);
  if (
    limitData < 0 ||
    !Number.isInteger(page) ||
    !Number.isInteger(limitData) ||
    page < 0 ||
    minAge < 0
  ) {
    res.status(400).json({
      message: "Invalid Arguments",
    });
  }
  let filteredArray = students.filter(
    (student) => student.city == city && student.age > Number(minAge),
  );
  if (!filteredArray) {
    res.status(404).json({
      message: "No records found",
    });
  }
  // page*limit  -> starting index
  res.status(200).json({
    message: "Data recieved",
    students: filteredArray.splice(pageNo * limitData - limitData, limitData),
  });
});

app.post("/students", (req, res) => {
  const { name, city, age } = req.body;
  if (!name && !city && !age) {
    return res.status(400).json({
      message: "Please provide all required feilds",
    });
  }
  // console.log(name,city,age)
  const student = { id: nextId++, name, city, age };

  students.push(student);
  res.status(202).json({
    message: "Item added successfully",
    students,
  });
});

app.delete("/students/:id", (req, res) => {
  const id = req.params.id;
  const student = students.findIndex((el) => el.id == id);
  if (student == -1) {
    return res.status(400).json({
      message: "No record found",
    });
  }
  students = students.filter((el) => el.id != id);
  res.status(200).json({
    message: "Data deleted successfully",
    students,
  });
});

//Put and patch
app.put("/students/:id",(req,res)=>{
  const id = Number(req.params.id);
  let {name,city,age} = req.body;
  if(!name){
    name = "unknown"
  }
  if(!city){
    city = "unknown"
  }
  if(!age){
    age = NaN
  }
  const student = students.findIndex(el=> el.id == id);
  if(student == -1){
    return res.status(404).json({
      message: "No record found",
    });
  }
  students[student] = { id, name, city, age };
  res.status(200).json({
    message: "Data updated successfully",
    students,
  });
});

app.patch("/students/:id",(req,res)=>{
  const id = Number(req.params.id);

  const student = students.find(el=> el.id == id);
  if(!student){
    return res.status(404).json({
      message: "No record found",
    });
  }
  Object.assign(student, req.body);
  res.status(200).json({
    message: "Data updated successfully",
    students,
  });
});

app.get("/user",(req,res)=>{
  console.log(req.ip);
  
  res.send("Welcome to user page");
})

app.listen(3000, () => {
  console.log("Server started at port 3000");
});
