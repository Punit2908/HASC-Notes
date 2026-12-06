import express from "express";
import fs from "fs";
import activityLogger from "./Middleware/activityLogger.js";
const app = express();

app.use(express.json());
// app.use(activityLogger);

//Methods - GET, POST, PUT, PATCH, DELETE

const students = [
  {
    id: 1,
    name: "John",
    age: 20,
  },
  {
    id: 2,
    name: "Jane",
    age: 21,
  },
  {
    id: 3,
    name: "Jack",
    age: 22,
  },
];

const nextid = 4;

app.get("/", (req, res) => {
  res.status(200).json({
    message: "Hello Everyone",
  });
});

app.get("/student", (req, res) => {
  res.status(200).json(students);
});

app.get("/student/:num/name/:name", (req, res) => {
  const { num, name } = req.params;
  const student = students.find(
    (el) => el.id === Number(num) && el.name === name,
  );
  console.log(name,num)
  console.log(student);
  if (!student) {
    res.status(400).send("No student found");
  }
  res.status(200).send({ ...student });
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
