import express from 'express';
import cors from 'cors';
const app = express();

app.use(
  cors({
    origin: 'http://localhost:5173',
  })
);
app.use(express.json());

const users = [
  {
    id: 1,
    name: 'Batman',
    email: 'batman@gmail.com',
  },
  {
    id: 2,
    name: 'Superman',
    email: 'superman@gmail.com',
  },
  {
    id: 3,
    name: 'Wonder Woman',
    email: 'wonderwoman@gmail.com',
  },
];
let nextId = 4;

app.get('/users', (req, res) => {
  setTimeout(()=>{
    res.status(200).json(users);
  },3000)
});

app.post('/users', (req, res) => {
  const { name, email } = req.body;
  const user = {
    id: nextId++,
    name,
    email,
  };
  users.push(user);
  res.status(201).json({ message: 'User created successfully', data: users });
});

app.listen(3000, () => {
  console.log('Server started at port 3000');
});
